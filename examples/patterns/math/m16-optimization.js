import { box, chart, dot, fn, mint, red, teal } from '../_kit.js';

export const title = '포물선에 내접하는 직사각형';
export const question = '윗변의 두 꼭짓점이 y=4−x² 위에 있고 밑변이 x축 위인 직사각형의 최대 넓이를 구하라.';
export const solution = '넓이는 2x(4−x²)이다. 도함수 8−6x²가 0인 x=2/√3에서 최댓값 32/(3√3)을 얻는다.';

const f = (x) => 4 - x * x,
  a = 2 / Math.sqrt(3);
export const result = 2 * a * f(a);

export default function draw() {
  return chart(
    [-2.5, 2.5],
    [0, 4.5],
    'x',
    'y',
    box(-a, 0, 2 * a, f(a), mint, teal),
    fn(f, -2, 2),
    dot([a, f(a)], 'P', red),
  );
}
