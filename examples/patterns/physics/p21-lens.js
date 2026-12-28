import { ellipse, point } from '@jaywoo0830a/logos';
import { arrow, blue, dot, edge, guide, ink, page, path, red, sky, teal } from '../_kit.js';

export const title = '볼록렌즈의 작도와 배율';
export const question = '초점거리 10 cm인 얇은 렌즈 왼쪽 30 cm에 높이 8 cm인 물체가 있다. 상의 위치, 높이, 방향은?';
export const solution = '1/v=1/10−1/30이므로 v=15 cm다. 배율은 −0.5이므로 높이는 4 cm이고 거꾸로 선 실상이다.';

const u = 30,
  v = 1 / (1 / 10 - 1 / u),
  s = 0.135,
  h = 8 * s;
const A = [-u * s, h],
  B = [v * s, (-h * v) / u];
export const result = v;

export default function draw() {
  return page(
    guide([-4.6, 0], [4.6, 0]),
    ellipse.center(point(0, 0)).semi(0.16, 2.3).fill(sky).color(blue),
    arrow([-u * s, 0], A, ink),
    arrow([v * s, 0], B, ink),
    path([A, [0, h], B], red),
    edge(A, B, teal),
    [-1, 1].map((i) => dot([10 * s * i, 0], 'F', blue, 5, 18)),
  );
}
