import { ellipse, point, vector } from '@jaywoo0830a/logos';
import { arrow, blue, dot, edge, gray, page, teal } from '../_kit.js';

export const title = '등고선의 법선과 접선';
export const question = 'f=x²+2y²의 (2,1)에서 최대 증가율과 등고선의 접선 기울기는?';
export const solution = '기울기 벡터는 (4,4)이므로 최대 증가율은 4√2다. 접선은 이 벡터에 수직이어서 기울기가 −1이다.';

const f = (x, y) => x * x + 2 * y * y,
  P = point(2, 1),
  g = vector.gradient(f).at(P).v;
export const result = Math.hypot(...g);

export default function draw() {
  return page(
    [2, 6, 12].map((k) =>
      ellipse
        .center(point(0, 0))
        .semi(Math.sqrt(k), Math.sqrt(k / 2))
        .color(k === 6 ? teal : gray),
    ),
    edge([0.6, 2.4], [3.5, -0.5]),
    arrow(P, [P.x + g[0] / 3, P.y + g[1] / 3]),
    dot(P, 'P', blue, -18, -5),
  );
}
