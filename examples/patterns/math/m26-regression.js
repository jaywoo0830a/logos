import { chart, dot, edge, fn, red, teal } from '../_kit.js';

export const title = '최소제곱 직선과 잔차';
export const question = '점 (1,2),(2,2),(3,4),(4,4)의 회귀직선과 잔차제곱합을 구하라.';
export const solution = '평균은 (2.5,3)이다. 기울기는 4/5이고 절편은 1이다. 잔차는 0.2,−0.6,0.6,−0.2로 제곱합 0.8이다.';

const data = [
    [1, 2],
    [2, 2],
    [3, 4],
    [4, 4],
  ],
  slope = data.reduce((s, [x, y]) => s + (x - 2.5) * (y - 3), 0) / 5,
  f = (x) => 3 + slope * (x - 2.5);
export const result = data.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0);

export default function draw() {
  return chart(
    [0, 5],
    [0, 6],
    'x',
    'y',
    fn(f, 0, 5),
    data.map(([x, y]) => [edge([x, y], [x, f(x)], red, 3), dot([x, y], '', teal)]),
  );
}
