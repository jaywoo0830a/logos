import { line, point, segment } from '@jaywoo0830a/logos';
import { dot, edge, fn, page, red, teal } from '../_kit.js';

export const title = '준선과 초점의 자취';
export const question = '포물선 y=x²/4 위에서 x=2인 P의 초점과 준선까지 거리를 비교하고 접선 기울기를 구하라.';
export const solution = 'P=(2,1), F=(0,1), 준선은 y=−1이다. 거리는 둘 다 2이며 도함수 x/2에서 기울기는 1이다.';

const f = (x) => (x * x) / 4,
  P = point(2, 1),
  F = point(0, 1),
  D = point(2, -1);
export const result = segment(F, P).length();

export default function draw() {
  return page(
    fn(f, -3.1, 3.1),
    line.horizontal(-1).dash([5, 4]),
    edge(F, P, teal),
    edge(P, D, teal),
    edge([0.5, -0.5], [3.5, 2.5], red),
    dot(P, 'P'),
    dot(F, 'F'),
    dot(D, 'D'),
  );
}
