import { circle, line, point, segment } from '@jaywoo0830a/logos';
import { blue, dot, edge, page, red } from '../_kit.js';

export const title = '교차하는 현과 점의 멱';
export const question =
  '반지름 2인 원의 중심에서 오른쪽으로 1만큼 떨어진 P를 지나는 수직 현의 길이와 두 조각의 곱을 구하라.';
export const solution =
  '수평 현의 두 조각은 3과 1이다. 수직 현은 P에서 이등분되어 한 조각은 √3, 전체는 2√3, 곱은 3이다.';

const O = point(0, 0),
  P = point(1, 0),
  C = circle.center(O).radius(2);
const [A, B] = point.intersectAll(line.vertical(1), C);
export const result = segment(A, P).length() * segment(B, P).length();

export default function draw() {
  return page(
    C.color(blue),
    edge(A, B, red),
    edge([-2, 0], [2, 0]),
    dot(P, 'P'),
    dot(A, 'A'),
    dot(B, 'B'),
    dot(O, 'O'),
  );
}
