import { chart, fn, guide, mark, red } from '../_kit.js';

export const title = '부하 저항과 최대 전력';
export const question = '기전력 12 V, 내부 저항 3 Ω인 전지에서 부하 저항을 바꾼다. 최대 전력과 이때의 효율은?';
export const solution =
  'P=144R/(R+3)²의 도함수 부호가 R=3에서 바뀐다. 최대 12 W이고 내부와 외부의 소비 전력이 같아 효율은 50%다.';

const E = 12,
  r = 3,
  power = (R) => (E * E * R) / (R + r) ** 2;
export const result = power(r);

export default function draw() {
  return chart(
    [0, 15],
    [0, 14],
    'R (Ω)',
    'P (W)',
    fn(power, 0, 15),
    mark(r, power(r), '12 W', red),
    guide([0, 12], [3, 12]),
  );
}
