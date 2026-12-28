import { group } from '@jaywoo0830a/logos';
import { disk, edge, mint, page, red, seq, teal } from '../_kit.js';

export const title = '작은 도형으로 패턴 조립하기';
export const question = '같은 꽃잎 여덟 장을 원형으로 배열하라.';
export const solution = '하나의 부품과 개수만 정의하고 전체 각을 등분한다. 각도 누적 오차 없이 매번 원본에서 회전한다.';

const petal = group(disk([1.45, 0], 0.52, mint, teal), edge([0, 0], [0.93, 0], teal));
const count = 8;

export default function draw() {
  return page(
    seq(count, (i) => petal.rotate((2 * Math.PI * i) / count)),
    disk([0, 0], 0.48, '#ffedd4', red),
  );
}
