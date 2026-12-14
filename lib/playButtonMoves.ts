// The Silver Play Button's "moods": short moves it plays at random, like a
// restless kid. Each one starts and ends in the resting pose, facing the front.

export type Pose = {
  ry: number; // turn left/right, deg
  rx: number; // nod, deg (negative bows forward)
  rz: number; // head tilt, deg
  y: number; // height, % of the plaque (negative is up)
  squash: number; // 0 = normal, positive = squashed, negative = stretched
};

export type Move = {
  seconds: number;
  turns?: number; // full turns made by the end of the move
  weight: number; // how often it gets picked; 0 = only as a reaction
  pose: (u: number) => Partial<Pose>; // u runs 0 -> 1
};

// Smoothly interpolates between [time, value] keyframes.
function track(u: number, keys: [number, number][]) {
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (u <= t1) {
      const [t0, v0] = keys[i - 1];
      const p = (u - t0) / (t1 - t0);
      return v0 + (v1 - v0) * p * p * (3 - 2 * p);
    }
  }
  return keys[keys.length - 1][1];
}

// One bounce between `from` and `to`: 0 on the ground, 1 at the top.
function arc(u: number, from: number, to: number) {
  if (u <= from || u >= to) return 0;
  const p = (u - from) / (to - from);
  return 4 * p * (1 - p);
}

const easeOut = (p: number) => 1 - Math.pow(1 - Math.min(Math.max(p, 0), 1), 4);

export const MOVES = {
  // Joyful: twirls fast, then glides to a stop.
  twirl: {
    seconds: 2.6,
    turns: 2,
    weight: 3,
    pose: (u) => ({ ry: 720 * easeOut(u), y: -9 * arc(u, 0, 0.3) }),
  },
  // Excited: three hops, each smaller than the last.
  hops: {
    seconds: 1.7,
    weight: 3,
    pose: (u) => ({
      y: -22 * arc(u, 0.1, 0.42) - 14 * arc(u, 0.47, 0.71) - 7 * arc(u, 0.75, 0.92),
      rz: track(u, [[0, 0], [0.26, -6], [0.59, 6], [0.83, -2], [1, 0]]),
      squash: track(u, [
        [0, 0], [0.09, 0.13], [0.18, -0.07], [0.38, 0], [0.45, 0.12], [0.52, -0.05],
        [0.68, 0], [0.73, 0.08], [0.79, -0.02], [0.91, 0.04], [1, 0],
      ]),
    }),
  },
  // Show-off: crouches, then leaps with a full turn in the air.
  leap: {
    seconds: 1.6,
    turns: 1,
    weight: 2,
    pose: (u) => ({
      ry: track(u, [[0, 0], [0.2, -14], [0.72, 360], [1, 360]]),
      y: -30 * arc(u, 0.2, 0.74),
      squash: track(u, [[0, 0], [0.17, 0.18], [0.3, -0.1], [0.68, 0], [0.79, 0.16], [0.9, -0.03], [1, 0]]),
    }),
  },
  // Giggling: quick little shakes that die away.
  giggle: {
    seconds: 1.1,
    weight: 2,
    pose: (u) => ({
      rz: 8 * Math.sin(u * Math.PI * 10) * (1 - u),
      y: -3 * Math.abs(Math.sin(u * Math.PI * 5)) * (1 - u),
    }),
  },
  // Curious: tilts its head and looks one way, then the other.
  curious: {
    seconds: 3,
    weight: 2,
    pose: (u) => ({
      ry: track(u, [[0, 0], [0.18, -38], [0.42, -38], [0.6, 38], [0.82, 38], [1, 0]]),
      rz: track(u, [[0, 0], [0.18, -9], [0.42, -9], [0.6, 9], [0.82, 9], [1, 0]]),
    }),
  },
  // Shy: hides its face, peeks, hides again, then turns back with a happy hop.
  shy: {
    seconds: 4,
    weight: 1,
    pose: (u) => ({
      ry: track(u, [[0, 0], [0.16, -140], [0.32, -140], [0.42, -52], [0.54, -52], [0.62, -140], [0.7, -140], [0.84, 0], [1, 0]]),
      rz: track(u, [[0, 0], [0.16, 5], [0.7, 5], [0.84, 0], [1, 0]]),
      y: -12 * arc(u, 0.84, 0.97),
    }),
  },
  // Sulking: droops, sighs, then cheers up with a hop.
  sulk: {
    seconds: 3.8,
    weight: 1,
    pose: (u) => ({
      rx: track(u, [[0, 0], [0.25, -26], [0.68, -26], [0.78, 0], [1, 0]]),
      rz: track(u, [[0, 0], [0.25, 7], [0.68, 7], [0.78, 0], [1, 0]]),
      y: -16 * arc(u, 0.78, 0.95),
      squash: track(u, [[0, 0], [0.25, 0.07], [0.42, 0.02], [0.55, 0.09], [0.68, 0.08], [0.78, 0.1], [0.84, -0.06], [0.95, 0.06], [1, 0]]),
    }),
  },
  // Dizzy: sways about after being spun hard.
  dizzy: {
    seconds: 2.4,
    weight: 0,
    pose: (u) => ({
      rz: 11 * Math.sin(u * Math.PI * 6) * (1 - u),
      ry: 16 * Math.sin(u * Math.PI * 4) * (1 - u),
      squash: 0.05 * Math.sin(u * Math.PI),
    }),
  },
} satisfies Record<string, Move>;

// Picks a random mood, never the same one twice in a row.
export function pickMove(previous: Move | null): Move {
  const options = (Object.values(MOVES) as Move[]).filter((m) => m.weight > 0 && m !== previous);
  let roll = Math.random() * options.reduce((sum, m) => sum + m.weight, 0);
  return options.find((m) => (roll -= m.weight) < 0) ?? options[0];
}
