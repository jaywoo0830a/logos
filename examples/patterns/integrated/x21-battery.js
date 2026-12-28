import { box, chart, dot, ink, mint, note, red, teal } from '../_kit.js';

export const title = '전지의 전하량과 에너지';
export const question =
  '전압 1.5 V가 일정한 이상 전지가 0.02 mol 전자를 공급할 수 있다. F=96500 C/mol, 전류 0.5 A일 때 작동 시간과 에너지는?';
export const solution =
  'Q=nF=1930 C이다. t=Q/I=3860 s이고 W=VQ=2895 J다. 그림에서 전력–시간 직사각형의 넓이가 에너지다.';

const Q = 0.02 * 96500,
  V = 1.5,
  I = 0.5,
  t = Q / I,
  power = V * I;
export const result = V * Q;

export default function draw() {
  return chart(
    [0, 4500],
    [0, 1],
    't (s)',
    'P (W)',
    box(0, 0, t, power, mint, teal),
    note(t / 2, 0.38, '2895 J', ink, 21),
    dot([t, power], '3860 s', red, -54, -8),
  );
}
