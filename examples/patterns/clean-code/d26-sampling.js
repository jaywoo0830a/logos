import { chart, dot, fn, path, red, seq } from '../_kit.js';

export const title = '표본 수를 한 변수로 제어하기';
export const question = '사인파의 다각선 근사에서 표본 개수를 늘리면 무엇이 변할까?';
export const solution = 'n개 구간에는 양 끝을 포함해 n+1개의 점이 필요하다. 점과 경로에 같은 배열을 쓴다.';

const n = 8;
const samples = seq(n + 1, (i) => {
  const t = (i * 2 * Math.PI) / n;
  return [t, Math.sin(t)];
});
export const result = samples.length;

export default function draw() {
  return chart(
    [0, 6.5],
    [-1.4, 1.4],
    't (rad)',
    'sin t',
    fn(Math.sin, 0, 2 * Math.PI),
    path(samples, red, 1.5),
    samples.map((p) => dot(p, '', red)),
  );
}
