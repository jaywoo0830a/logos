import { tex } from '@jaywoo0830a/logos';
import { blue, chart, fn, note, red } from '../_kit.js';

export const title = '원식에서 도함수 만들기';
export const question = '다항식이 변경될 때 미분식이 예전 값으로 남지 않게 하라.';
export const solution = '한 식에서 도함수와 두 그래프를 생성한다. 원식은 파랑, 도함수는 빨강이다.';

const f = tex`x^3-3x`,
  derivative = f.diff('x');

export default function draw() {
  return chart(
    [-2, 2],
    [-4, 10],
    'x',
    'y',
    fn(f, -2, 2),
    fn(derivative, -2, 2, red),
    note(-1.1, 7, 'f ′', red),
    note(-1, 3.1, 'f', blue),
  );
}
