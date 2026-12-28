import { annotate, point, region, triangle } from '@jaywoo0830a/logos';
import { disk, dot, gray, page, sky, teal } from '../_kit.js';

export const title = '부채꼴과 활꼴';
export const question = '반지름 2, 중심각 120°인 작은 활꼴의 넓이를 구하고 원 전체에서 차지하는 비율도 구하라.';
export const solution = '부채꼴 4π/3에서 삼각형 √3을 뺀다. 약 2.457이며 전체 4π의 약 19.55%다.';

const O = point(0, 0),
  a = (2 * Math.PI) / 3,
  A = point(2, 0),
  B = point.polar(2, a);
export const result = 2 * (a - Math.sin(a));

export default function draw() {
  return page(
    disk(O, 2, 'white', gray),
    region.wedge(O, 2, 0, a).fill(teal).opacity(0.45),
    triangle(O, A, B).fill(sky),
    annotate.angle(A, O, B).arc({ radius: 0.65 }).label('120°'),
    dot(O, 'O'),
  );
}
