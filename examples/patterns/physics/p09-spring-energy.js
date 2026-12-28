import { quantity } from '@jaywoo0830a/logos';
import { blue, chart, fn, note, teal } from '../_kit.js';

export const title = '용수철의 에너지 전환';
export const question =
  'k=200 N/m인 용수철에 달린 2 kg 물체를 10 cm 늘려 놓는다. 마찰 없이 평형점을 지날 때 최대 속력과 주기는?';
export const solution = '저장 에너지는 1 J로 모두 운동에너지가 된다. 최대 속력은 1 m/s, 주기는 2π√(m/k)≈0.628 s다.';

const k = 200,
  mass = 2,
  A = quantity(10, 'cm').to('m').value,
  U = (x) => (k * x * x) / 2;
export const result = Math.sqrt((2 * U(A)) / mass);

export default function draw() {
  return chart(
    [-0.1, 0.1],
    [0, 1.2],
    'x (m)',
    'E (J)',
    fn(U, -A, A),
    fn((x) => U(A) - U(x), -A, A, teal),
    note(0.01, 0.88, 'K', teal),
    note(-0.073, 0.75, 'U', blue),
  );
}
