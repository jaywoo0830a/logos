import { arrow, blue, disk, edge, gray, note, page, red, seq, teal } from '../_kit.js';

export const title = '브래그 회절의 차수';
export const question = '파장 0.15 nm, 결정면 간격 0.30 nm일 때 1차, 2차 회절각과 이론상 최대 차수를 구하라.';
export const solution = 'nλ=2d sin θ에서 1차는 약 14.48°, 2차는 30°다. sin θ≤1이므로 최대 n=4이며 90°의 한계 조건이다.';

const d = 0.3,
  lambda = 0.15,
  theta = Math.asin((2 * lambda) / (2 * d)),
  rise = 3.5 * Math.tan(theta);
export const result = Math.floor((2 * d) / lambda);

export default function draw() {
  return page(
    [0, -1.3].map((y) => [
      edge([-4, y], [4, y], gray),
      seq(9, (i) => disk([i - 4, y], 0.095, blue, blue)),
      arrow([-3.5, y + rise], [0, y], red),
      arrow([0, y], [3.5, y + rise], teal),
    ]),
    note(2, 0.55, '30°'),
    note(-4.35, -0.65, 'd'),
  );
}
