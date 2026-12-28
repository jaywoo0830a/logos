import { blue, chart, fn, guide, mark, teal } from '../_kit.js';

export const title = '평형상수의 온도 의존성';
export const question =
  '흡열 반응의 ΔH가 24 kJ/mol로 일정하고 300 K에서 K=2다. R=8.31 J/(mol·K)을 써서 330 K의 K와 반응 방향 변화를 구하라.';
export const solution =
  '반트호프 식 ln(K₂/K₁)=ΔH(1/T₁−1/T₂)/R에 대입하면 K₂≈4.80이다. 온도를 높인 직후 Q가 2라면 Q가 K₂보다 작아 정방향으로 진행한다.';

const H = 24000,
  R = 8.31,
  K = (T) => 2 * Math.exp((H / R) * (1 / 300 - 1 / T));
export const result = K(330);

export default function draw() {
  return chart(
    [280, 350],
    [0, 9],
    'T (K)',
    'K',
    fn(K, 280, 350, teal),
    mark(300, K(300), '2', blue),
    mark(330, K(330), K(330).toFixed(2)),
    guide([300, 2], [330, 2]),
  );
}
