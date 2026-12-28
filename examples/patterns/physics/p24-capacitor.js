import { chart, fn, guide, mark, red } from '../_kit.js';

export const title = '축전기 충전과 에너지';
export const question = 'R=2 kΩ, C=500 μF, 전원 10 V인 RC 회로를 0 V부터 충전한다. 1초 뒤 전압과 최종 저장 에너지는?';
export const solution = '시간상수 RC는 1 s다. 1초 뒤 전압은 10(1−e⁻¹)≈6.32 V이고 최종 에너지는 CV²/2=0.025 J다.';

const R = 2000,
  C = 500e-6,
  V = 10,
  tauRC = R * C,
  voltage = (t) => V * (1 - Math.exp(-t / tauRC));
export const result = voltage(1);

export default function draw() {
  return chart(
    [0, 5],
    [0, 12],
    't (s)',
    'V (V)',
    guide([0, V], [5, V]),
    fn(voltage, 0, 5),
    mark(1, voltage(1), '6.32 V', red, 12, 19),
  );
}
