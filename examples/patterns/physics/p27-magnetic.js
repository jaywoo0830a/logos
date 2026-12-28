import { point } from '@jaywoo0830a/logos';
import { arrow, blue, disk, dot, gray, note, page, red, seq, teal } from '../_kit.js';

export const title = '자기장 속 원운동';
export const question =
  '전하량의 크기가 2 C, 질량 1 kg인 모형 입자가 0.5 T 자기장에 수직으로 2 m/s로 들어온다. 반지름과 주기를 구하라.';
export const solution = '구심력 qvB=mv²/r에서 r=2 m다. 주기는 2πm/(qB)=2π s다. 양전하와 종이 안쪽 자기장을 그렸다.';

const m = 1,
  q = 2,
  B = 0.5,
  v = 2,
  r = (m * v) / (q * B);
export const result = (2 * Math.PI * r) / v;

export default function draw() {
  return page(
    seq(9, (i) =>
      seq(5, (j) =>
        point(i - 4, j - 2)
          .marker('cross', { size: 3 })
          .color(gray),
      ),
    ),
    disk([0, 0], r, 'none', blue),
    dot([r, 0], 'q', red),
    arrow([r, 0], [r, 1.7], teal),
    arrow([r, 0], [0.4, 0], red),
    note(2.4, 1.5, 'v'),
    note(1.3, 0.35, 'F'),
  );
}
