import { quantity } from '@jaywoo0830a/logos';
import { box, mint, note, page, sky } from '../_kit.js';

export const title = '단위 변환을 입력부에 모으기';
export const question = '0.8 m와 120 cm를 같은 그림에 옮길 때 어느 쪽이 얼마나 긴가?';
export const solution = '두 길이를 m로 바꾼 뒤 도면 배율을 곱한다. 차이는 0.4 m다.';

const lengths = [quantity(0.8, 'm'), quantity(120, 'cm')],
  meters = lengths.map((q) => q.to('m').value);
const scale = 5;
export const result = meters[1] - meters[0];

export default function draw() {
  return page(
    meters.map((m, i) => [
      box(-3, 1 - 2 * i, m * scale, 0.45, i ? mint : sky),
      note(-3 + (m * scale) / 2, 0.55 - 2 * i, String(lengths[i])),
    ]),
  );
}
