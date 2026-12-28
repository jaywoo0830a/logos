import { arrow, blue, box, gray, ink, note, page, red, seq, sky } from '../_kit.js';

export const title = '전해질의 전도도와 셀 상수';
export const question =
  '전극 간격 1 cm, 면적 2 cm²인 셀에서 2 V에 10 mA가 흐른다. 옴의 법칙이 성립할 때 저항과 전도도는?';
export const solution =
  '저항은 200 Ω이다. 셀 상수 L/A=0.5 cm⁻¹를 저항으로 나누면 0.0025 S/cm다. 그림은 전극 간격을 강조한 단면 모식도다.';

const resistance = 2 / 0.01,
  L = 1,
  area = 2;
export const result = L / area / resistance;

export default function draw() {
  return page(
    box(-3, -2, 6, 3, sky),
    [-1.45, 1.45].map((x) => box(x - 0.1, -1.6, 0.2, 3.4, gray, ink)),
    seq(8, (i) =>
      note(((i % 4) - 0.5 * 3) * 0.61, -0.45 - Math.floor(i / 4) * 0.63, i % 2 ? '−' : '+', i % 2 ? blue : red),
    ),
    arrow([-1.3, 0.48], [1.3, 0.48]),
    note(0, 0.8, '1 cm'),
    note(0, 2.12, '2 V · 10 mA'),
  );
}
