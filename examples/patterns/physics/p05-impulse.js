import { chart, dot, fn, note, red, shade, teal } from '../_kit.js';

export const title = '충격량에서 속도 변화까지';
export const question =
  '2 kg 수레에 힘이 0~2 s 동안 0에서 8 N까지 선형으로 증가한 뒤 4 s에 0이 되도록 선형으로 감소한다. 초기 속도 −3 m/s일 때 최종 속도는?';
export const solution = '삼각형의 넓이인 충격량은 16 N·s다. 속도가 8 m/s 증가하므로 최종 속도는 +5 m/s다.';

const peak = 8,
  duration = 4,
  F = (t) => peak * (1 - Math.abs(t - 2) / 2);
export const result = -3 + (peak * duration) / 4;

export default function draw() {
  return chart(
    [0, 5],
    [0, 10],
    't (s)',
    'F (N)',
    shade(F, 0, duration),
    fn(F, 0, duration),
    dot([2, 8], '8 N', red),
    note(2, 2.5, 'J', teal, 22),
  );
}
