import { cplx, point, polygon, segment } from '@jaywoo0830a/logos';
import { disk, dot, gray, guide, mint, page } from '../_kit.js';

export const title = '복소수의 여섯 제곱근';
export const question = 'z⁶=64의 근을 순서대로 연결한 도형의 한 변과 넓이는?';
export const solution =
  '근은 반지름 2인 원에서 60° 간격이다. 한 변 2인 정육각형의 넓이는 정삼각형 여섯 개를 합한 6√3이다.';

const roots = cplx.unity(6).map((z) => point(2 * z.re, 2 * z.im));
export const result = segment(roots[0], roots[1]).length();

export default function draw() {
  return page(
    disk([0, 0], 2, 'white', gray),
    polygon(...roots).fill(mint),
    roots.map((p, i) => [guide([0, 0], p), dot(p, 'z' + i)]),
  );
}
