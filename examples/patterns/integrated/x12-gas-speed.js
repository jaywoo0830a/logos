import { chart, dot, fn, guide, teal } from '../_kit.js';

export const title = '같은 온도에서의 분자 속력';
export const question =
  '300 K에서 He와 O₂의 몰질량이 4,32 g/mol이다. R=8.31 J/(mol·K)일 때 두 기체의 평균 제곱근 속력(rms)의 비와 평균 병진운동에너지 비는?';
export const solution =
  'vᵣₘₛ=√(3RT/M)이므로 He가 √8배 빠르다. 입자당 평균 병진운동에너지는 3kT/2로 같다. M은 kg/mol로 대입한다.';

const rms = (T, M) => Math.sqrt((3 * 8.31 * T) / M);
export const result = rms(300, 0.004) / rms(300, 0.032);

export default function draw() {
  return chart(
    [0, 500],
    [0, 2000],
    'T (K)',
    'v (m/s)',
    fn((t) => rms(t, 0.004), 0, 500),
    fn((t) => rms(t, 0.032), 0, 500, teal),
    dot([300, rms(300, 0.004)], 'He'),
    dot([300, rms(300, 0.032)], 'O₂', teal),
    guide([300, 0], [300, 1900]),
  );
}
