import { pendulum } from '@jaywoo0830a/logos/physics';
import { guide, note, page } from '../_kit.js';

export const title = '두 진자의 주기와 재회';
export const question =
  '길이가 0.25 m와 1 m인 진자를 같은 작은 각에서 놓는다. 긴 진자가 한 주기를 돌 때 짧은 진자는 몇 주기인가?';
export const solution =
  '주기는 길이의 제곱근에 비례한다. 긴 진자와 짧은 진자의 주기 비는 2여서 짧은 쪽은 두 주기를 돈다.';

const make = (x, L) => pendulum([x, 2]).length(L).angle('12°').perMeter(4).radius(0.16);
const short = make(-2, 0.25),
  long = make(1.5, 1);
export const result = long.smallAnglePeriod() / short.smallAnglePeriod();

export default function draw() {
  return page(
    [short, long].map((p) => [guide(p.anchor('pivot'), p.anchor('equilibrium')), p]),
    note(-2, 0.4, '0.25 m'),
    note(1, -0.7, '1 m'),
  );
}
