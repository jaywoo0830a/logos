import { circle, point, segment } from '@jaywoo0830a/logos';
import { arrow, dot, gray, page } from '../_kit.js';

export const title = '스타일 함수를 재사용하기';
export const question = '서로 다른 도형의 보조선을 한 번에 바꾸고 싶다.';
export const solution = '도형을 받아 점선 도형을 반환하는 함수를 둔다. 입력으로 받은 도형은 그대로 남는다.';

const auxiliary = (s) => s.color(gray).dash([5, 4]).stroke(1.3);
const O = point(0, 0);

export default function draw() {
  return page(
    auxiliary(circle.center(O).radius(2)),
    auxiliary(segment([-3, 0], [3, 0])),
    arrow(O, point.polar(2, '48°')),
    dot(O, 'O'),
  );
}
