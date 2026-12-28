import { block } from '@jaywoo0830a/logos/physics';
import { arrow, box, edge, ink, note, page } from '../_kit.js';

export const title = '피스톤에 추를 올린 뒤의 부피';
export const question =
  '면적 0.01 m²인 무마찰 피스톤 아래 이상기체가 100 kPa에서 6 L다. 질량 20 kg 추를 얹고 온도가 처음과 같아진다. g=10 m/s²에서 최종 압력과 부피는?';
export const solution =
  '추가 압력 mg/A는 20 kPa다. 압력 120 kPa에서 보일 법칙으로 부피는 5 L다. 피스톤 자체 질량을 무시한다.';

const extra = (20 * 10) / 0.01 / 1000,
  V = (100 * 6) / (100 + extra);
function cylinderAt(x, v) {
  const y = -2 + v * 0.55;
  return [box(x - 1, -2, 2, v * 0.55), edge([x - 1, y], [x + 1, y], ink, 6), note(x, -0.7, v + ' L')];
}
export const result = V;

export default function draw() {
  return page(
    cylinderAt(-2.5, 6),
    cylinderAt(2.5, V),
    block()
      .mass(20)
      .label('20 kg')
      .at([2.5, -2 + V * 0.55 + 0.45]),
    arrow([-1, 0], [1, 0]),
  );
}
