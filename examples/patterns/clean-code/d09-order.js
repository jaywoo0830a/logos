import { group, segment } from '@jaywoo0830a/logos';
import { box, guide, mint, note, page } from '../_kit.js';

export const title = '변환 순서 비교하기';
export const question = '평행이동 후 회전과 회전 후 평행이동의 결과가 같은가?';
export const solution = '원점에서 시작한 도형은 이동 후 90° 회전하면 위로, 회전 후 이동하면 오른쪽으로 간다.';

const tile = group(box(-0.38, -0.28, 0.76, 0.56));
const first = tile.translate(2, 0).rotate('90°'),
  second = tile.rotate('90°').translate(2, 0);
export const result = segment(first.anchor('origin'), second.anchor('origin')).length();

export default function draw() {
  return page(
    tile,
    first.fill(mint),
    second.fill('#fae5cf'),
    guide([0, 0.35], [0, 1.55]),
    guide([0.45, 0], [1.6, 0]),
    note(-1.45, 2, 'T → R'),
    note(2, -0.8, 'R → T'),
  );
}
