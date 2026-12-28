import { blue, chart, dot, note, path, red, teal } from '../_kit.js';

export const title = '자속 변화와 유도 기전력';
export const question =
  '100회 감은 코일에서 한 고리당 자속이 2초 동안 0에서 6 mWb로 선형으로 늘고 1초 유지한 뒤 1초 만에 선형으로 0이 된다. 각 구간의 기전력은?';
export const solution = '기전력은 −NΔΦ/Δt다. 처음 −0.3 V, 유지 중 0 V, 마지막 +0.6 V로 부호가 바뀐다.';

const N = 100,
  phi = [
    [0, 0],
    [2, 6],
    [3, 6],
    [4, 0],
  ];
const emf = phi.slice(1).map(([t, flux], i) => (-N * (flux - phi[i][1]) * 1e-3) / (t - phi[i][0]));
const label = (i) => (emf[i] > 0 ? '+' : '') + emf[i] + ' V';
export const result = emf[2];

export default function draw() {
  return chart(
    [0, 5],
    [0, 8],
    't (s)',
    'Φ (mWb)',
    path(phi, blue, 3),
    phi.map((p) => dot(p)),
    note(1, 5, label(0), red),
    note(2.5, 6.7, label(1), teal),
    note(4.1, 4, label(2), red),
  );
}
