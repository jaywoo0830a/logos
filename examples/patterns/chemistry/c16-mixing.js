import { blue, note, page, red, seq, vessel } from '../_kit.js';

export const title = '같은 용질의 두 용액 혼합';
export const question = '0.3 M 200 mL와 0.6 M 100 mL를 섞는다. 부피가 가산될 때 두 용액의 용질 기여량과 최종 농도는?';
export const solution =
  '각각 60 mmol씩 기여해 총량은 120 mmol이다. 300 mL에 녹아 있으므로 0.4 M이다. 점 하나는 10 mmol이다.';

const a = 0.3 * 200,
  b = 0.6 * 100;
const A = seq(a / 10, () => blue),
  B = seq(b / 10, () => red);
export const result = (a + b) / 300;

export default function draw() {
  return page(
    vessel(-3, 2 / 3, A, '200 mL'),
    vessel(0, 1 / 3, B, '100 mL'),
    vessel(3, 1, [...A, ...B], '300 mL'),
    note(-1.5, 0, '+'),
    note(1.5, 0, '→'),
  );
}
