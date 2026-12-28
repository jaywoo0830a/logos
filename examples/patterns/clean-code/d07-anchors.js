import { group } from '@jaywoo0830a/logos';
import { arrow, box, note, page } from '../_kit.js';

export const title = '연결점을 인터페이스로 쓰기';
export const question = '상자 폭과 위치를 바꿔도 두 상자 사이의 선을 다시 계산하지 않으려면?';
export const solution = '그룹의 양끝에 입출력 좌표를 등록한다. 연결선은 변환된 앵커를 읽는다.';

function stage(w, name) {
  return group(box(-w / 2, -0.55, w, 1.1), note(0, 0, name))
    .withAnchor('in', [-w / 2, 0])
    .withAnchor('out', [w / 2, 0]);
}
const first = stage(2, 'x').translate(-3, 0),
  last = stage(2.8, 'f(x)').translate(2.5, 0);

export default function draw() {
  return page(first, last, arrow(first.anchor('out'), last.anchor('in')));
}
