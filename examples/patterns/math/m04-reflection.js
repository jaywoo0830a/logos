import { line, point, segment } from '@jaywoo0830a/logos';
import { blue, dot, gray, guide, page, path, red, teal } from '../_kit.js';

export const title = '반사로 찾는 최단 경로';
export const question = 'A(−3,2)에서 x축을 한 번 거쳐 B(3,1)로 간다. 경유점의 x좌표와 최소 길이는?';
export const solution =
  'B를 반사한 B′까지의 직선이 최단이다. y가 2에서 −1까지 변하므로 경유점은 전체의 2/3 지점인 x=1이다. 길이는 3√5다.';

const A = point(-3, 2),
  B = point(3, 1),
  axis = line.horizontal(0);
const image = point.reflect(B).over(axis),
  P = point.intersect(axis, line.through(A, image));
export const result = segment(A, P).length() + segment(P, B).length();

export default function draw() {
  return page(
    axis.color(gray),
    guide(B, image),
    guide(P, image),
    path([A, P, B], blue, 3),
    dot(A, 'A'),
    dot(B, 'B'),
    dot(image, 'B′', teal),
    dot(P, 'P', red, 8, 19),
  );
}
