export const toAngle = (v01: number) => (v01 * 360) % 360;           // 0..360
export const toV01 = (deg: number) => (((deg % 360) + 360) % 360) / 360;
export function angleFromPointer(cx: number, cy: number, x: number, y: number) {
  const rad = Math.atan2(y - cy, x - cx);
  const deg = (rad * 180) / Math.PI;
  return (deg + 360) % 360;
}
