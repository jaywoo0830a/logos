import { chart, fn, note, red, shade, teal } from '../_kit.js';

export const title = '위치에 따라 바뀌는 힘';
export const question =
  'F(x)=6−2x N이 0~5 m 동안 2 kg 질점에 작용한다. 초기 속력 2 m/s일 때 순일과 최종 속력을 구하라.';
export const solution =
  '양의 면적은 9 J, 음의 면적은 −4 J로 순일은 5 J다. 운동에너지는 4 J에서 9 J가 되어 속력은 3 m/s다.';

const F = (x) => 6 - 2 * x,
  W = 6 * 5 - 5 ** 2;
export const result = Math.sqrt(4 + W);

export default function draw() {
  return chart(
    [0, 5],
    [-5, 7],
    'x (m)',
    'F (N)',
    shade(F, 0, 3, 0, teal),
    shade(F, 3, 5, 0, red),
    fn(F, 0, 5),
    note(0.9, 1.6, '+9 J', teal),
    note(4.4, -1, '−4 J', red),
  );
}
