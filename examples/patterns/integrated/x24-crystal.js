import { box, disk, guide, ink, mint, note, page, red, teal } from '../_kit.js';

export const title = '면심 입방 격자의 충전율';
export const question =
  '원자가 접하는 면심 입방 단위 세포에서 원자 수와 충전율을 구하라. 그림은 한 면의 중심을 지나는 단면이다.';
export const solution = '꼭짓점 8×1/8과 면 중심 6×1/2로 총 4개다. 면 대각선 √2a=4r에서 충전율은 π/(3√2)≈0.7405다.';

const a = 3.1,
  r = (a * Math.SQRT2) / 4;
const corners = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
].map((p) => p.map((v) => (v * a) / 2));
export const result = (4 * ((4 * Math.PI * r ** 3) / 3)) / a ** 3;

export default function draw() {
  return page(
    corners.map((p) => disk(p, r)),
    disk([0, 0], r, mint, teal),
    box(-a / 2, -a / 2, a, a, 'none', ink),
    guide(corners[0], corners[3], red),
    note(0, -2.27, 'a', ink),
  );
}
