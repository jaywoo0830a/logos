import { chart, dot, fn, note, red, shade, teal } from '../_kit.js';

export const title = '교점과 두 곡선 사이의 넓이';
export const question = '두 곡선 y=x², y=2x의 교점을 구하고 둘러싸인 넓이를 계산하라.';
export const solution = 'x(x−2)=0에서 x는 0과 2다. 위 함수에서 아래 함수를 빼고 적분하면 4/3이다.';

const f = (x) => x * x,
  g = (x) => 2 * x;
export const result = 2 ** 2 - 2 ** 3 / 3;

export default function draw() {
  return chart(
    [0, 2.5],
    [0, 7],
    'x',
    'y',
    shade(g, 0, 2, f, teal),
    fn(f, 0, 2.5),
    fn(g, 0, 2.5, teal),
    dot([2, 4], 'P', red, 9, 15),
    note(0.9, 1.28, 'S', teal),
  );
}
