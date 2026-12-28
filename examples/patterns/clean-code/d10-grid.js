import { blue, disk, mint, page, seq, sky, teal } from '../_kit.js';

export const title = '배치를 데이터에서 생성하기';
export const question = '크기가 다른 원을 4열로 배치하되 행별 코드를 없애라.';
export const solution = '인덱스를 열 수로 나눈 몫과 나머지로 행과 열을 정한다.';

const columns = 4;
const stamps = seq(12, (i) => {
  const x = ((i % columns) - 1.5) * 2.1,
    y = (1 - Math.floor(i / columns)) * 1.8;
  return disk([x, y], 0.18 + i * 0.046, i % 2 ? sky : mint, i % 2 ? blue : teal);
});

export default function draw() {
  return page(stamps);
}
