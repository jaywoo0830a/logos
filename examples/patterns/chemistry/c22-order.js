import { bars } from '../_kit.js';

export const title = '초기 속도법의 반응 차수';
export const question =
  'A 농도를 두 배로 하면 속도가 네 배, B만 두 배로 하면 속도가 두 배다. 두 농도를 세 배로 하면 몇 배인가?';
export const solution = 'A에 2차, B에 1차인 v=k[A]²[B]이다. 전체 3차라 두 농도를 함께 세 배로 하면 27배다.';

const rate = (a, b) => a * a * b;
export const result = rate(3, 3);

export default function draw() {
  return bars(
    ['1, 1', '2, 1', '1, 2', '3, 3'],
    [
      [1, 1],
      [2, 1],
      [1, 2],
      [3, 3],
    ].map(([a, b]) => rate(a, b)),
    'Relative rate',
    3,
  );
}
