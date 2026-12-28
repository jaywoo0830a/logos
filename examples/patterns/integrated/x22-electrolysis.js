import { blue, chart, dot, fn, note, red, shade } from '../_kit.js';

export const title = '전류의 적분과 금속 이온';
export const question =
  'Cu²⁺가 구리로 환원되는 모형에서 965초 동안 전류가 0에서 4 A까지 선형으로 증가한다. 전류 효율 100%, F=96500 C/mol, 구리 몰질량 63.5 g/mol일 때 전자 몰수와 구리 질량은?';
export const solution =
  '전하량은 삼각형 넓이 1930 C로 전자가 0.02 mol이다. 구리 이온 하나에 전자 두 개가 필요하므로 구리는 0.01 mol, 0.635 g이다.';

const duration = 965,
  peak = 4,
  I = (t) => (peak * t) / duration,
  Q = (duration * peak) / 2;
export const result = (Q / 96500 / 2) * 63.5;

export default function draw() {
  return chart(
    [0, 1000],
    [0, 5],
    't (s)',
    'I (A)',
    shade(I, 0, duration),
    fn(I, 0, duration),
    note(680, 1.1, 'Q = ' + Q + ' C', blue),
    dot([duration, peak], peak + ' A', red, -40, -10),
  );
}
