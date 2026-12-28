import { arrow, box, disk, edge, ink, note, page, red, seq, sky, teal } from '../_kit.js';

export const title = '삼투압이 만드는 힘';
export const question =
  '300 K, 농도 차 0.01 mol/L인 비전해질 이상 용액에서 면적 2 cm²의 선택적 투과막에 대응하는 삼투압과 힘은? R=8.31 J/(mol·K)이다.';
export const solution =
  '농도 차는 10 mol/m³이다. π=cRT=24930 Pa이고 면적 0.0002 m²를 곱하면 4.986 N이다. 실제로 흐름을 막는 압력차의 크기다.';

const pressure = 0.01 * 1000 * 8.31 * 300,
  area = 2e-4;
export const result = pressure * area;

export default function draw() {
  return page(
    box(-4, -1.6, 8, 3.2, sky),
    edge([0, -1.6], [0, 1.6], ink, 4).dash([4, 4]),
    seq(12, (i) => disk([0.65 + (i % 4) * 0.86, -1 + Math.floor(i / 4)], 0.12, teal, teal)),
    arrow([-2, 0], [-0.2, 0]),
    note(-2, 2, 'H₂O'),
    note(2, 2, '0.01 M'),
    note(0, -2.16, 'πA = 4.986 N', red),
  );
}
