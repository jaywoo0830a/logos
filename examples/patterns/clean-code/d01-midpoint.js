import { point, segment } from '@jaywoo0830a/logos';
import { blue, dot, edge, page, red, teal } from '../_kit.js';

export const title = '중점을 직접 입력하지 않기';
export const question = '양 끝점을 바꿔도 두 조각의 길이가 같으려면 어떻게 그릴까?';
export const solution = '중점 M은 A와 B에서 한 번 계산한다. 두 선분과 점 라벨에 같은 M을 쓴다.';

const A = point(-3, -1),
  B = point(3, 1.5),
  M = point.midpoint(A, B);
export const result = segment(A, M).length() - segment(M, B).length();

export default function draw() {
  return page(edge(A, M, blue, 3), edge(M, B, teal, 3), dot(A, 'A'), dot(M, 'M', red), dot(B, 'B', teal));
}
