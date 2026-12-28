import { circle, line, point, triangle } from '@jaywoo0830a/logos';
import { dot, edge, guide, page, red, sky, teal } from '../_kit.js';

export const title = '내접원과 넓이 분할';
export const question =
  '직각변이 3, 4인 삼각형의 내접원 반지름을 구하라. 각 꼭짓점에서 내접원의 접점까지 잰 길이를 하나씩 택해 더하면 얼마인가?';
export const solution =
  '빗변은 5, 반둘레는 6이다. 넓이 6을 반둘레로 나누면 r=1이다. 각 꼭짓점에서 하나씩 택한 접선 길이의 합은 6이다.';

const A = point(-2, -1.5),
  B = point(2, -1.5),
  C = point(-2, 1.5);
const tri = triangle(A, B, C),
  inc = circle.inscribed(tri),
  I = point(inc.center());
export const result = inc.radius();

export default function draw() {
  return page(
    tri.fill(sky),
    inc.fill('white').color(teal),
    [A, B, C].map((p) => guide(p, I)),
    edge(I, point.foot(I).onto(line.through(B, C)), red),
    dot(I, 'I'),
    dot(A, 'A'),
    dot(B, 'B'),
    dot(C, 'C'),
  );
}
