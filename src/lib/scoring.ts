export const circDist = (a: number, b: number) => {
  const d = Math.abs(a - b);
  return Math.min(d, 1 - d); // 0..0.5
};

export const BANDS = [
  // get color from tailwind
  { max: 0.02, points: 4, color: "green" },
  { max: 0.08, points: 3, color: "blue" },
  { max: 0.13, points: 2, color: "yellow" },
  { max: 0.18, points: 1, color: "orange" },
] as const;

export function pointsForDistance(d: number) {
  for (const b of BANDS) if (d <= b.max) return b.points;
  return 0;
}
