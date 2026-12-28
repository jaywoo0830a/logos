import { chart, dot, edge, fn, red, teal } from '../_kit.js';

export const title = '삼차함수의 두 극값과 변곡점';
export const question = 'f(x)=x³−3x의 극값 차와 두 극점을 잇는 직선의 기울기는?';
export const solution =
  '도함수가 0인 x=−1, 1에서 함수값은 각각 2, −2다. 높이 차는 4, 기울기는 −2이며 직선은 변곡점인 원점을 지난다.';

const f = (x) => x ** 3 - 3 * x;
export const result = f(-1) - f(1);

export default function draw() {
  return chart(
    [-2, 2],
    [-3, 3],
    'x',
    'f(x)',
    fn(f, -2, 2),
    edge([-1, f(-1)], [1, f(1)], teal),
    dot([-1, 2], 'A', red),
    dot([1, -2], 'B', red),
    dot([0, 0], 'O'),
  );
}
