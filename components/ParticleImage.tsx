"use client";

import { useImperativeHandle, useRef, type Ref } from "react";
import Image from "next/image";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP);

// --- Shaders -----------------------------------------------------------
// All motion (position mix, idle drift, point size, ash color/alpha) is
// computed on the GPU from a single `uProgress` uniform. That's what makes
// this scale to tens of thousands of points: the CPU only ever touches one
// float per scroll tick, never the per-particle buffers.

const VERTEX_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute vec3 aTarget;
  attribute vec3 aRandom;
  attribute vec3 color;

  varying vec3 vColor;
  varying float vProgress;

  float easeInOut(float t) {
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vColor = color;

    float eased = easeInOut(clamp(uProgress, 0.0, 1.0));
    vProgress = eased;

    vec3 pos = mix(position, aTarget, eased);

    // Idle drift grows with how "loose" the particle currently is, so the
    // assembled image stays crisp and the scattered ash gently wanders.
    float t = uTime * (0.35 + aRandom.z * 0.3);
    pos.x += sin(t + aRandom.x * 6.2831) * 0.03 * eased;
    pos.y += cos(t * 1.3 + aRandom.y * 6.2831) * 0.03 * eased;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeFalloff = mix(1.0, 0.55, eased);
    gl_PointSize = uSize * uPixelRatio * sizeFalloff;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vProgress;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float edge = smoothstep(0.5, 0.3, d);

    vec3 ash = vec3(0.24, 0.22, 0.2);
    vec3 col = mix(vColor, ash, vProgress * 0.6);

    float alpha = edge * mix(1.0, 0.55, vProgress);

    gl_FragColor = vec4(col, alpha);
  }
`;

// --- Pixel sampling ------------------------------------------------------

interface ParticleData {
  positions: Float32Array;
  targets: Float32Array;
  randoms: Float32Array;
  colors: Float32Array;
  planeWidth: number;
  planeHeight: number;
  sampleWidth: number;
}

/**
 * Loads a PNG and downsamples it to roughly `maxParticles` pixels by
 * drawing it into a small offscreen canvas (the browser does the
 * resampling), then reads that back with getImageData. Transparent pixels
 * are skipped so only the actual subject becomes particles.
 *
 * `driftUp` flips the ash's vertical drift: falling away (gravity) by
 * default, rising like embers/smoke when true — used for mobile, where the
 * next section arrives from below, so upward-drifting ash reads better.
 */
async function buildParticleData(
  src: string,
  maxParticles: number,
  driftUp: boolean,
): Promise<ParticleData> {
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();

  const aspect = img.naturalWidth / img.naturalHeight;
  const sampleHeight = Math.max(1, Math.round(Math.sqrt(maxParticles / aspect)));
  const sampleWidth = Math.max(1, Math.round(aspect * sampleHeight));

  const canvas = document.createElement("canvas");
  canvas.width = sampleWidth;
  canvas.height = sampleHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas context unavailable");
  ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
  const { data } = ctx.getImageData(0, 0, sampleWidth, sampleHeight);

  const planeHeight = 2;
  const planeWidth = aspect * planeHeight;

  const positions: number[] = [];
  const colors: number[] = [];
  const targets: number[] = [];
  const randoms: number[] = [];

  const ALPHA_THRESHOLD = 24;

  for (let y = 0; y < sampleHeight; y++) {
    for (let x = 0; x < sampleWidth; x++) {
      const i = (y * sampleWidth + x) * 4;
      const a = data[i + 3];
      if (a < ALPHA_THRESHOLD) continue;

      const px = (x / Math.max(1, sampleWidth - 1) - 0.5) * planeWidth;
      const py = -(y / Math.max(1, sampleHeight - 1) - 0.5) * planeHeight;

      positions.push(px, py, 0);
      colors.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);

      const rx = Math.random() * 2 - 1;
      const ry = Math.random() * 2 - 1;
      const rz = Math.random() * 2 - 1;
      randoms.push(rx, ry, rz);

      // Ash target: scatter outward from the image center, drift vertically
      // (down like falling ash, or up like rising embers — see `driftUp`),
      // and spread a bit in depth so it doesn't read as flat.
      const dirX = px === 0 ? rx : px;
      const dirY = py === 0 ? ry : py;
      const dirLen = Math.hypot(dirX, dirY) || 1;
      const spread = 1.6 + Math.random() * 2.2;
      const drift = (1.2 + Math.random() * 1.8) * (driftUp ? 1 : -1);

      targets.push(
        px + (dirX / dirLen) * spread + rx * 0.6,
        py + (dirY / dirLen) * spread * 0.4 + drift + ry * 0.4,
        rz * 1.8,
      );
    }
  }

  return {
    positions: new Float32Array(positions),
    colors: new Float32Array(colors),
    targets: new Float32Array(targets),
    randoms: new Float32Array(randoms),
    planeWidth,
    planeHeight,
    sampleWidth,
  };
}

/**
 * Fits an orthographic camera so the plane always fills the container's
 * full height (cropping width if the container is narrower than the
 * plane's aspect) — the particle equivalent of the original
 * `h-full w-auto object-contain` + `overflow-hidden` image treatment.
 */
function fitOrthoCameraToHeight(
  camera: THREE.OrthographicCamera,
  containerWidth: number,
  containerHeight: number,
  planeHeight: number,
) {
  const containerAspect = containerWidth / containerHeight;
  const viewHeight = planeHeight;
  const viewWidth = viewHeight * containerAspect;

  camera.left = -viewWidth / 2;
  camera.right = viewWidth / 2;
  camera.top = viewHeight / 2;
  camera.bottom = -viewHeight / 2;
  camera.near = 0.1;
  camera.far = 100;
  camera.updateProjectionMatrix();

  return { viewWidth, viewHeight };
}

// --- Device tiering --------------------------------------------------------
// Coarse-pointer (touch) devices generally mean weaker GPUs and, on
// phones specifically, smaller screens where a huge particle count buys
// nothing visually. Scale the budget down instead of shipping the same
// desktop particle count everywhere.

function getDevicePixelRatioCap(isHandheld: boolean) {
  return isHandheld ? 1.5 : 2;
}

function getEffectiveMaxParticles(base: number) {
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const width = window.innerWidth;

  if (coarsePointer && width < 700) return Math.min(base, 6000); // phones
  if (coarsePointer && width < 1100) return Math.min(base, 10000); // tablets
  return base; // desktop / precise pointer
}

// --- Component -------------------------------------------------------------

export interface ParticleImageHandle {
  /**
   * Drive the ash shader directly: 0 = fully assembled photo, 1 = fully
   * ash. Called every scrub tick from the parent's own ScrollTrigger
   * (Hero owns the pin), so this bypasses React state/re-renders entirely
   * — same reasoning as the direct opacity writes below.
   */
  setProgress: (value: number) => void;
}

export interface ParticleImageProps {
  /** Path to the source PNG (transparent background works best). */
  src: string;
  alt: string;
  /** Classes for the wrapper — should size/position it exactly like the image it replaces. */
  className?: string;
  /** Roughly how many particles to build — downsampled from the source PNG. */
  maxParticles?: number;
  priority?: boolean;
  ref?: Ref<ParticleImageHandle>;
}

export default function ParticleImage({
  src,
  alt,
  className = "",
  maxParticles = 16000,
  priority = false,
  ref,
}: ParticleImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Reassigned inside the effect below to a function that actually writes
  // the uniform; stays a no-op whenever reduced motion is on (or before/
  // after the WebGL setup is live) so a stray call from Hero is harmless.
  const applyProgressRef = useRef<(value: number) => void>(() => {});

  // Reads the media query without a hydration mismatch: server (and first
  // paint) always gets the safe `true` snapshot, then React reconciles to
  // the real value once mounted, and re-renders on OS-level changes.
  const reducedMotion = usePrefersReducedMotion();

  useImperativeHandle(ref, () => ({
    setProgress: (value: number) => applyProgressRef.current(value),
  }));

  useGSAP(
    () => {
      // Reduced-motion (or still-unknown-on-server) path: no WebGL, no
      // shader uniform to drive — just the plain image rendered below.
      if (reducedMotion) return;
      if (!canvasRef.current) return;

      const isHandheld = window.matchMedia("(pointer: coarse)").matches;
      const pixelRatioCap = getDevicePixelRatioCap(isHandheld);
      const effectiveMaxParticles = getEffectiveMaxParticles(maxParticles);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: canvasRef.current,
          alpha: true,
          // Our fragment shader already softens each point's edge itself,
          // so MSAA buys little here — skip it for the perf headroom.
          antialias: false,
          powerPreference: isHandheld ? "low-power" : "default",
        });
      } catch {
        // No WebGL support — stay on the static image fallback.
        return;
      }

      let disposed = false;
      let rafId = 0;
      const startTime = performance.now();

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      camera.position.z = 5;

      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: 6 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, pixelRatioCap) },
        },
        transparent: true,
        depthWrite: false,
      });

      const geometry = new THREE.BufferGeometry();
      let planeWidth = 2;
      let planeHeight = 2;
      let sampleWidth = 1;

      // The PNG stays showing (crisp, untouched) at rest. The moment
      // progress actually moves off zero, the particle canvas fades in
      // (300ms, via the `transition-opacity` classes below) and takes
      // over — a soft crossfade rather than a snap, so the handoff itself
      // reads as part of the dissolve instead of a visible swap. Direct
      // DOM writes here (not React state) because this can fire every
      // frame during a scrub.
      const REVEAL_THRESHOLD = 0.004;
      let particlesVisible = false;

      function setParticlesVisible(visible: boolean) {
        if (visible === particlesVisible) return;
        particlesVisible = visible;
        if (canvasRef.current) canvasRef.current.style.opacity = visible ? "1" : "0";
        if (imgRef.current) imgRef.current.style.opacity = visible ? "0" : "1";
      }

      applyProgressRef.current = (value: number) => {
        material.uniforms.uProgress.value = value;
        setParticlesVisible(value > REVEAL_THRESHOLD);
      };

      buildParticleData(src, effectiveMaxParticles, isHandheld)
        .then((data) => {
          if (disposed) return;

          geometry.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
          geometry.setAttribute("aTarget", new THREE.BufferAttribute(data.targets, 3));
          geometry.setAttribute("aRandom", new THREE.BufferAttribute(data.randoms, 3));
          geometry.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));

          scene.add(new THREE.Points(geometry, material));

          planeWidth = data.planeWidth;
          planeHeight = data.planeHeight;
          sampleWidth = data.sampleWidth;

          resize();
        })
        .catch(() => {
          // Keep the static image fallback if the image couldn't be decoded.
        });

      function resize() {
        if (!canvasRef.current) return;
        const { clientWidth, clientHeight } = canvasRef.current;
        if (clientWidth === 0 || clientHeight === 0) return;

        const pixelRatio = Math.min(window.devicePixelRatio, pixelRatioCap);
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(clientWidth, clientHeight, false);

        const { viewWidth } = fitOrthoCameraToHeight(camera, clientWidth, clientHeight, planeHeight);

        // World-space size of one particle's grid cell, converted to
        // on-screen device pixels for gl_PointSize.
        const worldPerPixel = viewWidth / clientWidth;
        const gridWorldPerParticle = planeWidth / sampleWidth;
        material.uniforms.uSize.value = (gridWorldPerParticle / worldPerPixel) * 1.5;
        material.uniforms.uPixelRatio.value = pixelRatio;
      }

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvasRef.current);

      function tick() {
        if (disposed) return;
        material.uniforms.uTime.value = (performance.now() - startTime) / 1000;
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
      }
      tick();

      return () => {
        disposed = true;
        applyProgressRef.current = () => {};
        cancelAnimationFrame(rafId);
        ro.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion, src, maxParticles],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {/* Crisp and visible at rest. Fades out (300ms) once the particle
          canvas takes over on scroll — see setParticlesVisible above. */}
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="pointer-events-none object-cover transition-opacity duration-300"
      />
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
