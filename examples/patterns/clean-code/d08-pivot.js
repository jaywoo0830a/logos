import { arc, group, point } from '@jaywoo0830a/logos';
import { blue, dot, edge, page, red, teal } from '../_kit.js';

export const title = '회전축을 명시하기';
export const question = '문을 열어도 경첩 위치가 고정되도록 그려라.';
export const solution = '문짝의 시작점을 피벗으로 지정한다. 끝점이 지나는 호의 반지름은 문 폭이다.';

const hinge = point(-2, -1.7),
  width = 4.4;
const door = group(edge(hinge, [hinge.x + width, hinge.y], blue, 5)).withAnchor('tip', [hinge.x + width, hinge.y]);
const open = door.rotate('58°', hinge);

export default function draw() {
  return page(
    door,
    open.color(teal),
    arc.circle(hinge, width).from(door.anchor('tip')).to(open.anchor('tip')).dash([5, 4]),
    dot(hinge, 'H', red, -19, 15),
  );
}
