import { block, force, freeBody } from '@jaywoo0830a/logos/physics';
import { arrow, blue, box, gray, note, page, teal } from '../_kit.js';

export const title = '엘리베이터의 저울';
export const question =
  '60 kg 승객이 위로 이동하다 2 m/s²로 감속한다. g=10 m/s²일 때 저울이 받는 힘과 정지 때 대비 비율은?';
export const solution = '위쪽을 양으로 잡으면 N−mg=−2m이다. N은 480 N이고 정지 때의 80%다.';

const mass = 60,
  g = 10,
  a = -2,
  body = block().mass(mass).at([0, 0]);
const N = mass * (g + a);
export const result = N;

export default function draw() {
  return page(
    box(-2.7, -2.6, 5.4, 5.2, 'white', gray),
    body,
    freeBody(body, [force.gravity(body, { g }), force.applied([0, 0], 0, N).label('N').color(blue)], {
      perNewton: 0.003,
    }),
    arrow([3, 0], [3, 1.5], teal),
    note(3.45, 0.8, 'v'),
    arrow([3.8, 0], [3.8, -1]),
    note(4.2, -0.5, 'a'),
  );
}
