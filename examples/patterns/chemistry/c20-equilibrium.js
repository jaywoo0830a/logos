import { blue, chart, dot, fn, guide, teal } from '../_kit.js';

export const title = '반응 진행도와 평형상수';
export const question =
  '1 L에서 A+B⇌C가 진행한다. 초기 농도는 1,1,0 M이고 평형에서 C가 0.6 M이다. 남은 두 농도와 Kc는?';
export const solution =
  'A와 B는 각각 0.6 M 감소해 0.4 M이다. 농도 수치로 계산한 평형상수는 0.6/0.4²=3.75다. 가로축은 시간 대신 반응 진행 농도다.';

const x = 0.6,
  remaining = (t) => 1 - t;
export const result = x / remaining(x) ** 2;

export default function draw() {
  return chart(
    [0, 0.8],
    [0, 1.1],
    'Extent (mol/L)',
    'mol/L',
    fn(remaining, 0, x),
    fn((t) => t, 0, x, teal),
    guide([x, 0], [x, 1]),
    dot([x, 0.4], 'A, B', blue, 9, 16),
    dot([x, 0.6], 'C', teal),
  );
}
