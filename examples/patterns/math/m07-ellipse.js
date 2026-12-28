import { ellipse, point, segment } from '@jaywoo0830a/logos';
import { blue, dot, guide, page, path, red, sky, teal } from '../_kit.js';

export const title = '타원의 초점 거리';
export const question = '장반경 3, 단반경 2인 타원의 위쪽 꼭짓점에서 두 초점까지의 거리 합과 이심률을 구하라.';
export const solution =
  '초점 거리는 중심에서 √5다. 피타고라스 정리에 의해 두 거리는 각각 3이고 합은 6이다. 이심률은 √5/3이다.';

const a = 3,
  b = 2,
  c = Math.sqrt(a * a - b * b),
  P = [0, b];
const F = [-c, 0],
  G = [c, 0];
export const result = segment(F, P).length() + segment(G, P).length();

export default function draw() {
  return page(
    ellipse.center(point(0, 0)).semi(a, b).fill(sky).color(blue),
    guide([-a, 0], [a, 0]),
    path([F, P, G], teal),
    dot(F, 'F₁', red),
    dot(G, 'F₂', red),
    dot(P, 'P'),
  );
}
