import { chart, fn, guide, mark, teal } from '../_kit.js';

export const title = '냉각 곡선으로 시간상수 추정';
export const question =
  '실온 20°C에서 용액이 80°C에서 10분 뒤 50°C가 됐다. 뉴턴 냉각 모형에서 35°C가 되는 때와 냉각상수를 구하라.';
export const solution = '실온과의 차가 60에서 30으로 반감된다. k=ln2/10≈0.0693 min⁻¹이고 차가 15가 되려면 20분 걸린다.';

const room = 20,
  k = Math.log(2) / 10,
  T = (t) => room + 60 * Math.exp(-k * t);
export const result = Math.log(60 / (35 - room)) / k;

export default function draw() {
  return chart(
    [0, 40],
    [0, 90],
    't (min)',
    'T (°C)',
    guide([0, room], [40, room]),
    fn(T, 0, 40, teal),
    [10, 20].map((t) => mark(t, T(t), T(t).toFixed(0) + '°C')),
  );
}
