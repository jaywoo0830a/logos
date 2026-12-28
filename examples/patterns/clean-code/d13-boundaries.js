import { point } from '@jaywoo0830a/logos';
import { arrow, edge, gray, note, page, teal } from '../_kit.js';

export const title = '열린 끝점과 닫힌 끝점 구분하기';
export const question = '−3은 포함하고 2는 제외하는 구간을 어디서 관리할까?';
export const solution = '개폐 여부를 데이터로 둔다. 끝점 렌더러가 한 곳에서 마커를 결정한다.';

const ends = [
  { x: -3, open: false },
  { x: 2, open: true },
];

export default function draw() {
  return page(
    arrow([-4, 0], [4, 0], gray),
    edge([-3, 0], [2, 0], teal, 4),
    ends.map(({ x, open }) => [point(x, 0).dot({ open }).size(6).color(teal), note(x, -0.45, x)]),
    note(0, 1, '[−3, 2)', teal, 22),
  );
}
