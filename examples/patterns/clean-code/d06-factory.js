import { group } from '@jaywoo0830a/logos';
import { disk, page, red } from '../_kit.js';

export const title = '도형 생성 함수의 책임 좁히기';
export const question = '반지름만 다른 표적 세 개를 일관된 비율로 그려라.';
export const solution = '표적 함수는 원점에서 동심원만 조립한다. 배치와 크기는 호출부에서 결정한다.';

function target(r) {
  return group(disk([0, 0], r), disk([0, 0], r * 0.62, 'white'), disk([0, 0], r * 0.23, red, red));
}

export default function draw() {
  return page(target(0.65).translate(-3.4, 0), target(1.1).translate(-0.8, 0), target(1.55).translate(2.55, 0));
}
