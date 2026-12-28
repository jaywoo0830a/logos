import { annotate, point, segment, triangle } from '@jaywoo0830a/logos';
import { dot, page, red, sky } from '../_kit.js';

export const title = '같은 길이에 같은 표시 쓰기';
export const question = '이등변삼각형의 두 변에 일관된 합동 표시를 넣어라.';
export const solution = '양쪽 사선을 배열로 묶고 각 선분에 같은 tick을 적용한다.';

const top = point(0, 2),
  left = point(-3, -1.5),
  right = point(3, -1.5);
const legs = [left, right].map((p) => segment(top, p));

export default function draw() {
  return page(
    triangle(left, right, top).fill(sky),
    legs.map((s) => annotate.tick(s).color(red).stroke(2.4)),
    dot(top, 'A'),
    dot(left, 'B'),
    dot(right, 'C'),
  );
}
