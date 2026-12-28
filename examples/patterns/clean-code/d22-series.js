import { blue, chart, fn, note, red, teal } from '../_kit.js';

export const title = '함수군은 매개변수 배열로 그리기';
export const question = '세 지수 감쇠 곡선을 범례와 함께 유지하라.';
export const solution = '색과 계수를 한 행에 저장한다. 같은 행에서 곡선과 이름을 함께 만든다.';

const rates = [
  [0.3, blue],
  [0.7, teal],
  [1.5, red],
];

export default function draw() {
  return chart(
    [0, 5],
    [0, 1.2],
    't',
    'A',
    rates.map(([k, color], i) => [
      fn((t) => Math.exp(-k * t), 0, 5, color),
      note(4, 1.05 - 0.14 * i, 'k = ' + k, color, 15),
    ]),
  );
}
