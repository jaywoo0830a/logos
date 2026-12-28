import { blue, dot, edge, gray, guide, page, red } from '../_kit.js';

export const title = '색상에 역할 부여하기';
export const question = '보조선과 최종 결과를 매번 다른 색으로 칠하는 문제를 줄여라.';
export const solution = '역할별 팔레트를 한곳에 둔다. 흑백에서도 보조선을 구분하도록 점선을 함께 쓴다.';

const style = { source: blue, construction: gray, result: red };
const A = [-3, -1],
  B = [2, 2],
  H = [2, -1];

export default function draw() {
  return page(
    guide(A, H, style.construction),
    guide(H, B, style.construction),
    edge(A, B, style.source, 3),
    dot(H, 'H', style.result),
    dot(A, 'A'),
    dot(B, 'B'),
  );
}
