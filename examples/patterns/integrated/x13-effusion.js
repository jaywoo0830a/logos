import { chart, fn, mark, teal } from '../_kit.js';

export const title = '분출 시간으로 미지 기체 알아내기';
export const question =
  '같은 조건에서 같은 양의 O₂와 미지 기체가 작은 구멍을 통과하는 데 각각 40 s, 30 s 걸린다. 속도 비와 미지 기체의 몰질량은?';
export const solution =
  '분출률은 시간의 역수이므로 미지 기체가 4/3배 빠르다. 그레이엄 법칙에서 몰질량은 32(30/40)²=18 g/mol이다.';

const time = (mass) => 40 * Math.sqrt(mass / 32),
  M = 32 * (30 / 40) ** 2;
export const result = M;

export default function draw() {
  return chart([0, 50], [0, 60], 'M (g/mol)', 't (s)', fn(time, 0, 50), mark(32, 40, 'O₂'), mark(M, 30, 'X', teal));
}
