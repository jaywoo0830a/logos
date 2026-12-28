import { annotate, point, vector } from '@jaywoo0830a/logos';
import { dot, edge, page, red } from '../_kit.js';

export const title = '조립 전에 불변식 확인하기';
export const question = '직각 표시를 넣기 전에 정말 수직인지 확인하라.';
export const solution = '내적이 허용 오차를 넘으면 렌더를 중단한다. 틀린 도형이 교재에 들어가는 일을 줄인다.';

const O = point(0, -1),
  A = point(3, 0),
  B = point(-1, 2);
const u = vector.between(O, A).v,
  v = vector.between(O, B).v;
const product = u[0] * v[0] + u[1] * v[1];
if (Math.abs(product) > 1e-9) throw new Error('not orthogonal');
export const result = product;

export default function draw() {
  return page(
    edge(O, A),
    edge(O, B),
    annotate.angle(A, O, B).arc({ radius: 0.7 }).rightAngle().color(red),
    dot(O, 'O'),
    dot(A, 'A'),
    dot(B, 'B'),
  );
}
