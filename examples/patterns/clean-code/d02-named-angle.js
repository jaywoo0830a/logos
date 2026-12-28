import { annotate } from '@jaywoo0830a/logos';
import { blue, dot, edge, page, teal } from '../_kit.js';

export const title = '각의 꼭짓점을 이름으로 지정하기';
export const question = '세 점의 순서를 바꿔 각이 뒤집히는 실수를 어떻게 줄일까?';
export const solution = 'from, vertex, to를 이름으로 지정한다. 두 변도 같은 꼭짓점에서 출발한다.';

const vertex = [-2, -1.5],
  from = [3, -1.5],
  to = [1, 2];

export default function draw() {
  return page(
    edge(vertex, from),
    edge(vertex, to),
    annotate.angle({ from, vertex, to }).arc({ radius: 1.3 }).color(teal).label('θ'),
    dot(vertex, 'V', blue, -18, 15),
  );
}
