"use client";

import { useEffect, useRef } from "react";
import { SPB_BACK, SPB_FRONT } from "@/components/silverPlayButtonImages";
import { MOVES, pickMove, type Move, type Pose } from "@/lib/playButtonMoves";

// Drag-to-rotate 3D Silver Play Button. Styles are the .spb-* rules in globals.css.
const DEPTH = 12;

// Left alone it plays random moods (lib/playButtonMoves.ts). Dragging pauses
// them until RESUME_AFTER ms after release. A tap tickles it, a double tap makes
// it leap, and a hard flick leaves it dizzy.
const RESUME_AFTER = 1200;
const REST_TILT = -6;
const DIZZY_SPEED = 7; // deg per frame at release

// `className` goes on the outer wrapper. Set --w there to resize the plaque; use
// important utilities (trailing "!") so they win over the base .spb-wrap rule.
export default function SilverPlayButton({ className = "" }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const shadow = shadowRef.current;
    if (!stage || !card || !shadow) return;

    // Metal thickness between front and back.
    const edges: HTMLDivElement[] = [];
    for (let i = -DEPTH / 2 + 1; i < DEPTH / 2; i++) {
      const edge = document.createElement("div");
      edge.className = "spb-edge";
      edge.style.transform = `translateZ(${i}px)`;
      edge.style.filter = `brightness(${0.85 + Math.abs(i) * 0.02})`;
      card.insertBefore(edge, card.firstChild);
      edges.push(edge);
    }

    let rx = REST_TILT, ry = -18, vx = 0, vy = 0;
    let drag = false, lx = 0, ly = 0, lt = 0, frame = 0;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = 0; // previous frame's timestamp
    let resumeAt = 0; // moods stay paused until this time
    let wokeAt: number | null = null; // null while paused
    let base = 0; // whole turns made so far, deg
    let move: Move | null = null;
    let previous: Move | null = null;
    let queued: Move | null = MOVES.leap; // plays next; the first is a hello
    let moveStart = 0;
    let restUntil = 0;
    let downAt = 0, travel = 0;
    let rz = 0, y = 0, squash = 0;

    function pause(ms: number) {
      wokeAt = null;
      move = null;
      resumeAt = performance.now() + ms;
    }

    // The pose the current mood wants right now.
    function currentPose(now: number): Partial<Pose> {
      if (wokeAt === null) {
        wokeAt = now;
        base = Math.round(ry / 360) * 360;
        restUntil = queued ? now : now + 500;
      }
      if (move && now - moveStart >= move.seconds * 1000) {
        base += (move.turns ?? 0) * 360;
        previous = move;
        move = null;
        restUntil = now + 500 + Math.random() * 1300;
      }
      if (!move && now >= restUntil) {
        move = queued ?? pickMove(previous);
        queued = null;
        moveStart = now;
      }
      if (move) return move.pose((now - moveStart) / 1000 / move.seconds);
      return { rz: 1.5 * Math.sin(now / 500) }; // fidgets while waiting
    }

    function render() {
      card!.style.transform =
        `translateY(${(y + squash * 50).toFixed(2)}%) rotateZ(${rz.toFixed(2)}deg) ` +
        `scale(${(1 + squash * 0.6).toFixed(3)}, ${(1 - squash).toFixed(3)}) ` +
        `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      const rad = (ry * Math.PI) / 180;
      const s = Math.sin(rad);
      const c = Math.cos(rad);
      card!.style.setProperty("--gx", `${(50 - s * 60).toFixed(1)}%`);
      card!.style.setProperty("--gy", `${(35 + rx * 1.5).toFixed(1)}%`);
      card!.style.setProperty("--sx", `${(-60 - s * 45).toFixed(1)}%`);
      card!.style.setProperty("--go", (0.3 + Math.abs(s) * 0.5).toFixed(2));
      shadow!.style.setProperty("--shs", (0.35 + 0.65 * Math.abs(c)).toFixed(3));
    }

    function loop(now: number) {
      const dt = Math.max(0, Math.min(now - last, 50));
      last = now;
      // Coast to a stop after a flick.
      if (!drag && (Math.abs(vy) > 0.2 || Math.abs(vx) > 0.2)) {
        ry += vy;
        rx += vx;
        vy *= 0.95;
        vx *= 0.9;
      }
      const coasting = Math.abs(vy) > 0.2 || Math.abs(vx) > 0.2;
      let pose: Partial<Pose> = {};
      if (!drag && !coasting && !reduceMotion && now >= resumeAt) {
        pose = currentPose(now);
        // Turn back to the front gently at first, then follow the mood closely.
        const tau = 45 + 220 * Math.exp(-(now - wokeAt!) / 350);
        const k = 1 - Math.exp(-dt / tau);
        ry += (base + (pose.ry ?? 0) - ry) * k;
        rx += (REST_TILT + (pose.rx ?? 0) - rx) * k;
      }
      const k = 1 - Math.exp(-dt / 40);
      rz += ((pose.rz ?? 0) - rz) * k;
      y += ((pose.y ?? 0) - y) * k;
      squash += ((pose.squash ?? 0) - squash) * k;
      rx = Math.max(-35, Math.min(35, rx));
      render();
      frame = requestAnimationFrame(loop);
    }

    function onDown(e: PointerEvent) {
      drag = true;
      pause(0);
      queued = null;
      downAt = performance.now();
      travel = 0;
      vx = vy = 0;
      lx = e.clientX;
      ly = e.clientY;
      lt = performance.now();
      stage!.classList.add("spb-drag");
      try {
        stage!.setPointerCapture(e.pointerId);
      } catch {}
    }

    function onMove(e: PointerEvent) {
      if (!drag) return;
      const now = performance.now();
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      const dt = Math.max(now - lt, 1);
      travel += Math.abs(dx) + Math.abs(dy);
      ry += dx * 0.6;
      rx -= dy * 0.4;
      vy = (dx * 0.6 * 16) / dt;
      vx = (-dy * 0.4 * 16) / dt;
      lx = e.clientX;
      ly = e.clientY;
      lt = now;
    }

    function onEnd(e: PointerEvent) {
      if (!drag) return;
      drag = false;
      pause(RESUME_AFTER);
      stage!.classList.remove("spb-drag");
      if (performance.now() - lt > 80) vx = vy = 0;
      if (Math.abs(vy) > DIZZY_SPEED) {
        queued = MOVES.dizzy;
        resumeAt = 0; // straight after it stops coasting
      } else if (e.type === "pointerup" && travel < 8 && performance.now() - downAt < 350) {
        vx = vy = 0;
        queued = Math.random() < 0.5 ? MOVES.giggle : MOVES.hops;
        resumeAt = 0;
      }
    }

    // Double-click: leaps and lands facing the front.
    function onDoubleClick() {
      vx = vy = 0;
      if (reduceMotion) {
        ry = Math.round(ry / 360) * 360;
        rx = 0;
        return;
      }
      pause(0);
      queued = MOVES.leap;
    }

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onEnd);
    stage.addEventListener("pointercancel", onEnd);
    stage.addEventListener("dblclick", onDoubleClick);

    // Only run while on screen, so the hello is seen and nothing is
    // animated out of view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) {
          last = performance.now();
          pause(400);
          queued = MOVES.leap;
          frame = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.5 },
    );
    render();
    observer.observe(stage);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onEnd);
      stage.removeEventListener("pointercancel", onEnd);
      stage.removeEventListener("dblclick", onDoubleClick);
      edges.forEach((edge) => edge.remove());
    };
  }, []);

  return (
    <div className={`spb-wrap ${className}`}>
      <div ref={stageRef} className="spb-stage">
        <div className="spb-float">
          <div ref={cardRef} className="spb-card">
            <div className="spb-face">
              <div
                className="spb-img"
                role="img"
                aria-label="Silver Play Button presented to Sareef Miya for passing 100,000 subscribers"
                style={{ backgroundImage: `url('${SPB_FRONT}')` }}
              />
              <div className="spb-sheen" />
              <div className="spb-glare" />
            </div>
            <div className="spb-back">
              <div
                className="spb-img"
                aria-hidden="true"
                style={{ backgroundImage: `url('${SPB_BACK}')` }}
              />
              <div className="spb-sheen" />
              <div className="spb-glare" />
            </div>
          </div>
        </div>
      </div>
      <div ref={shadowRef} className="spb-shadow" />
    </div>
  );
}
