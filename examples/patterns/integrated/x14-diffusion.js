import { chart, fn, guide, mark, teal } from '../_kit.js';

export const title = '확산 거리와 시간의 제곱근';
export const question =
  '1차원에서 용질의 확산계수는 2 μm²/s이다. rms 거리가 10 μm가 될 때와 20 μm가 될 때의 시간을 구하라.';
export const solution =
  '평균제곱변위는 2Dt다. 거리가 10 μm면 25초, 20 μm면 100초다. 거리 두 배에는 시간이 네 배 필요하다.';

const D = 2,
  rms = (t) => Math.sqrt(2 * D * t);
export const result = 20 ** 2 / (2 * D);

export default function draw() {
  return chart(
    [0, 110],
    [0, 24],
    't (s)',
    'rms (μm)',
    fn(rms, 0, 110),
    mark(25, 10, '10'),
    mark(100, 20, '20', teal, -30, -10),
    guide([0, 10], [25, 10]),
  );
}
