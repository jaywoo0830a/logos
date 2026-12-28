import { disk, dot, edge, guide, page, red } from '../_kit.js';

export const title = '허용 범위를 함수에서 검사하기';
export const question = '원 안의 현을 만들 때 높이가 반지름을 넘는 입력을 차단하라.';
export const solution = '루트 계산 전에 높이를 검사한다. 반지름 2, 높이 1이면 현 길이는 2√3이다.';

const r = 2;
function chord(y) {
  if (Math.abs(y) > r) throw new RangeError('outside circle');
  const x = Math.sqrt(r * r - y * y);
  return edge([-x, y], [x, y], red, 3);
}
export const result = chord(1).length();

export default function draw() {
  return page(disk([0, 0], r), chord(1), guide([0, 0], [0, 1]), dot([0, 0], 'O'));
}
