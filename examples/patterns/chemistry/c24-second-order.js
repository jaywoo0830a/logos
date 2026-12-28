import { chart, dot, fn, red } from '../_kit.js';

export const title = '이차 반응의 직선화';
export const question = '1/[A]가 0초에 2, 10초에 7 L/mol이다. 이차 반응의 속도상수와 20초의 농도를 구하라.';
export const solution = '직선의 기울기 k는 0.5 L/(mol·s)이다. 20초에서 역수는 12이므로 농도는 약 0.0833 M다.';

const k = (7 - 2) / 10,
  inv = (t) => 2 + k * t;
export const result = 1 / inv(20);

export default function draw() {
  return chart(
    [0, 25],
    [0, 16],
    't (s)',
    '1/[A] (L/mol)',
    fn(inv, 0, 22),
    [0, 10, 20].map((t) => dot([t, inv(t)], String(inv(t)), red)),
  );
}
