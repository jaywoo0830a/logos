import { chart, dot, fn, guide, mark, red, teal } from '../_kit.js';

export const title = '검량선으로 원시료 농도 복원';
export const question =
  '표준액의 흡광도는 A=0.04+0.12c다. 5배 희석한 시료가 0.52일 때 희석액과 원시료 농도를 mg/L로 구하라.';
export const solution = '바탕 흡광도 0.04를 빼고 0.12로 나누면 4 mg/L다. 희석배수를 곱하면 원시료는 20 mg/L다.';

const A = (c) => 0.04 + 0.12 * c,
  x = (0.52 - A(0)) / 0.12;
export const result = x * 5;

export default function draw() {
  return chart(
    [0, 6],
    [0, 0.8],
    'c (mg/L)',
    'A',
    fn(A, 0, 6),
    [1, 2, 3, 5].map((c) => dot([c, A(c)], '', teal)),
    guide([0, 0.52], [x, 0.52]),
    mark(x, 0.52, 'sample', red, 12, 16),
  );
}
