import { arrow, box, mint, note, page, seq, teal } from '../_kit.js';

export const title = '나노 입자로 나눈 표면적';
export const question =
  '한 변 1 μm 정육면체를 한 변 100 nm인 정육면체들로 나누어 분리한다. 개수와 총 표면적은 처음의 몇 배인가?';
export const solution =
  '축마다 10등분하므로 1000개다. 한 입자의 표면적은 1/100이어서 총 표면적은 10배다. 그림은 절단면이다.';

const n = 1000 / 100;
export const result = n ** 3;

export default function draw() {
  return page(
    box(-4, -1.5, 3, 3),
    arrow([-0.65, 0], [0.65, 0]),
    seq(n, (j) => seq(n, (i) => box(1 + (i * 3) / n, -1.5 + (j * 3) / n, 3 / n, 3 / n, mint, teal).stroke(0.9))),
    note(-2.5, -2, '1 μm'),
    note(2.5, -2, '10 × 10'),
  );
}
