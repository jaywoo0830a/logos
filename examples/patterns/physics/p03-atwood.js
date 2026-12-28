import { group } from '@jaywoo0830a/logos';
import { block, overPulley, pulley } from '@jaywoo0830a/logos/physics';
import { arrow, page, teal } from '../_kit.js';

export const title = '질량이 다른 두 추의 장력';
export const question = '이상적인 도르래에 3 kg과 2 kg을 매단다. g=10 m/s²일 때 가속도와 장력은?';
export const solution = '두 운동방정식을 더하면 a=(3−2)g/(3+2)=2 m/s²다. 무거운 쪽에서 T=3(10−2)=24 N이다.';

const heavy = 3,
  light = 2,
  g = 10,
  a = ((heavy - light) * g) / (heavy + light);
const wheel = pulley([0, 1.4]).radius(0.94),
  left = block().at([-0.94, -1.55]).label('3 kg'),
  right = block().at([0.94, -0.6]).label('2 kg');
export const result = heavy * (g - a);

export default function draw() {
  return page(
    wheel,
    group(overPulley(wheel, left.anchor('top'), right.anchor('top'))).color(teal),
    left,
    right,
    arrow([-2, -0.85], [-2, -2]),
    arrow([2, -1.3], [2, -0.15]),
  );
}
