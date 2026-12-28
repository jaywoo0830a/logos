import { bars, seq } from '../_kit.js';

export const title = '이항분포의 대칭성';
export const question = '공정한 동전을 6번 던져 앞면이 2회 이상 4회 이하일 확률과 최빈값은?';
export const solution = '경우의 수는 15+20+15=50이다. 전체 64개로 나누면 25/32이며 최빈값은 3이다.';

const counts = [1];
for (let k = 1; k <= 6; k++) counts.push((counts[k - 1] * (7 - k)) / k);
export const result = counts.slice(2, 5).reduce((a, b) => a + b, 0) / 64;

export default function draw() {
  return bars(
    seq(7, (i) => 'k=' + i),
    counts,
    'Count / 64',
    3,
  );
}
