import { point, scene } from '@jaywoo0830a/logos';
import { disk, dot, edge, red } from '../_kit.js';

export const title = '계산과 표시 정밀도 분리하기';
export const question = '단위원의 점을 소수 둘째 자리로 표시해도 원 위에 정확히 남겨라.';
export const solution = '계산 중에는 원래 좌표를 보존하고 라벨을 만들 때만 반올림한다.';

const P = point.polar(1, '37°');
const text = P.coords.map((v) => v.toFixed(2)).join(', ');
export const result = Math.hypot(...P.coords);

export default function draw() {
  return scene()
    .size(640, 384)
    .equal()
    .view([-2, 2], [-1.2, 1.2])
    .add(disk([0, 0], 1), edge([0, 0], P), dot(P, '(' + text + ')', red));
}
