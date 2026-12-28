import { box, mint, page, red, sky, teal } from '../_kit.js';

export const title = '등비수열로 채우는 정사각형';
export const question = '한 변 4인 정사각형의 남은 부분을 매번 반으로 나눈다. 여섯 조각의 넓이 합과 남은 넓이는?';
export const solution = '남은 넓이는 16/2⁶=0.25다. 따라서 칠한 부분은 15.75다.';

const pieces = [];
let x = -2,
  y = -2,
  w = 4,
  h = 4;
for (let i = 0; i < 6; i++) {
  if (i % 2 === 0) {
    w /= 2;
    pieces.push(box(x, y, w, h, sky));
    x += w;
  } else {
    h /= 2;
    pieces.push(box(x, y, w, h, mint, teal));
    y += h;
  }
}
export const result = 16 - w * h;

export default function draw() {
  return page(pieces, box(x, y, w, h, 'white', red));
}
