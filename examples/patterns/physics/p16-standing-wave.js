import { chart, dot, fn, red, seq, teal } from '../_kit.js';

export const title = '정상파에서 마디와 파장';
export const question = '양 끝이 고정된 길이 3 m인 줄에 배가 4개다. 파동 속력이 60 m/s일 때 파장과 진동수는?';
export const solution = '반파장 네 개가 3 m이므로 λ=1.5 m다. f=v/λ=40 Hz이고 양 끝을 포함한 마디는 5개다.';

const L = 3,
  n = 4,
  wave = (x) => Math.sin((n * Math.PI * x) / L);
export const result = (60 * n) / (2 * L);

export default function draw() {
  return chart(
    [0, L],
    [-1.4, 1.4],
    'x (m)',
    'y',
    fn(wave, 0, L),
    fn((x) => -wave(x), 0, L, teal).dash([5, 4]),
    seq(n + 1, (i) => dot([(i * L) / n, 0], '', red)),
  );
}
