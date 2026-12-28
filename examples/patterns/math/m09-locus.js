import { point, segment } from '@jaywoo0830a/logos';
import { blue, disk, dot, edge, guide, page, red, teal } from '../_kit.js';

export const title = '거리비가 일정한 원';
export const question = 'A(−1,0), B(1,0)에 대해 PA=2PB인 점의 자취와 x축 교점을 구하라.';
export const solution = '양변을 제곱해 정리하면 (x−5/3)²+y²=16/9이다. x축 교점은 1/3과 3이다.';

const A = point(-1, 0),
  B = point(1, 0),
  C = point(5 / 3, 0),
  P = point(5 / 3, 4 / 3);
export const result = segment(A, P).length() / segment(B, P).length();

export default function draw() {
  return page(
    disk(C, 4 / 3),
    guide([-3, 0], [4, 0]),
    edge(A, P, blue),
    edge(B, P, red),
    dot(A, 'A'),
    dot(B, 'B', red, -6, 20),
    dot(P, 'P'),
    dot(C, 'C', teal),
  );
}
