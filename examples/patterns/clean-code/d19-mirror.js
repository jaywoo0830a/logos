import { line, point, segment } from '@jaywoo0830a/logos';
import { dot, gray, guide, page, red, teal } from '../_kit.js';

export const title = '대칭점은 연산으로 구하기';
export const question = '대칭축을 기울여도 두 점을 잇는 선분이 수직으로 만나는가?';
export const solution = '반사와 수선의 발을 같은 직선에서 구하면 두 점의 중점이 수선의 발과 일치한다.';

const axis = line.through(point(-4, -1), point(4, 1)),
  A = point(-1, 1.8),
  B = point.reflect(A).over(axis),
  H = point.foot(A).onto(axis);
export const result = segment(point.midpoint(A, B), H).length();

export default function draw() {
  return page(axis.color(gray), guide(A, B), dot(A, 'A'), dot(B, 'A′', teal), dot(H, 'H', red));
}
