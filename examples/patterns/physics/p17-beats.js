import { chart, fn, red } from '../_kit.js';

export const title = '맥놀이와 포락선';
export const question =
  '진폭이 1인 8 Hz와 10 Hz의 음파가 동시에 양의 최댓값에서 출발한다. 2초 동안 맥놀이는 몇 주기이고 처음 진폭이 사라지는 때는?';
export const solution =
  '합은 2cos(2πt)cos(18πt)다. 절댓값 포락선은 초당 두 번 반복하므로 2초에 네 주기이며 첫 영점은 0.25 s다.';

const wave = (t) => Math.cos(16 * Math.PI * t) + Math.cos(20 * Math.PI * t),
  env = (t) => 2 * Math.abs(Math.cos(2 * Math.PI * t));
export const result = env(0.25);

export default function draw() {
  return chart(
    [0, 1],
    [-2.5, 2.5],
    't (s)',
    'A',
    fn(wave, 0, 1),
    fn(env, 0, 1, red).dash([4, 4]),
    fn((t) => -env(t), 0, 1, red).dash([4, 4]),
  );
}
