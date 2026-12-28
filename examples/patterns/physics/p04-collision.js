import { block } from '@jaywoo0830a/logos/physics';
import { arrow, guide, mint, page, teal } from '../_kit.js';

export const title = '완전 비탄성 충돌';
export const question =
  '2 kg 물체가 오른쪽 4 m/s, 1 kg 물체가 왼쪽 2 m/s로 움직이다 붙는다. 충돌 후 속도와 손실 에너지는?';
export const solution = '총운동량은 6 kg·m/s여서 함께 2 m/s로 이동한다. 초기 18 J에서 최종 6 J를 빼면 12 J가 감소한다.';

const m = 2,
  n = 1,
  u = 4,
  v = -2,
  V = (m * u + n * v) / (m + n);
const cart = (x, y, name) => block().at([x, y]).label(name);
export const result = 0.5 * (m * u * u + n * v * v - (m + n) * V * V);

export default function draw() {
  return page(
    cart(-3, 1.3, '2 kg'),
    cart(3, 1.3, '1 kg').fill(mint),
    arrow([-2.3, 1.3], [-0.3, 1.3]),
    arrow([2.3, 1.3], [1.3, 1.3]),
    guide([-4, 0], [4, 0]),
    cart(-0.675, -1.3, '2 kg'),
    cart(0.675, -1.3, '1 kg').fill(mint),
    arrow([1.35, -1.3], [1.35 + V / 2, -1.3], teal),
  );
}
