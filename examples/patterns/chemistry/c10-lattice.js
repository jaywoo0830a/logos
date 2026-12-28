import { blue, disk, mint, note, page, seq, sky, teal } from '../_kit.js';

export const title = '이온 격자의 단위 조성';
export const question =
  '교대로 배열된 2차원 이온 모형에서 내부 양이온의 최근접 음이온 수와 양이온 대 음이온의 비를 구하라.';
export const solution =
  '상하좌우 네 이웃이 반대 전하다. 6×4 영역에는 양쪽이 12개씩이어서 1 대 1이다. 평면 모형의 이웃 수는 실제 3차원 NaCl의 배위수와 다르다.';

const rows = 4,
  cols = 6;
const lattice = seq(rows, (j) =>
  seq(cols, (i) => {
    const p = [(i - 2.5) * 1.2, (j - 1.5) * 1.2],
      positive = (i + j) % 2 === 0;
    return [
      disk(p, positive ? 0.36 : 0.5, positive ? sky : mint, positive ? blue : teal),
      note(...p, positive ? '+' : '−'),
    ];
  }),
);
export const result = (rows * cols) / 2;

export default function draw() {
  return page(lattice);
}
