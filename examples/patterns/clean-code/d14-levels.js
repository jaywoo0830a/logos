import { chart, dot, fn, red, shade } from '../_kit.js';

export const title = '레이어 순서로 선 가림 막기';
export const question = '음영이 그래프의 선이나 표본점을 덮지 않게 하라.';
export const solution = '영역, 경계, 관찰점 순서로 add를 나누면 각 층을 따로 교체할 수 있다.';

const f = (x) => 2 + Math.cos(x);
const frame = chart([-3, 3], [0, 4], 'x', 'f(x)');

export default function draw() {
  return frame
    .add(shade(f, -2, 2))
    .add(fn(f, -3, 3))
    .add(dot([0, f(0)], 'max', red));
}
