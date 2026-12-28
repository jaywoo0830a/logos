import { blue, chart, dot, fn, guide, teal } from '../_kit.js';

export const title = '고도에 따른 중력과 원궤도 속력';
export const question =
  '지표면에서 중력이 g인 행성의 반지름을 R이라 한다. 고도 R에서 중력과 원궤도 속력을 지표면 기준으로 비교하라.';
export const solution = '중심까지 거리가 2R이 되어 중력은 1/4배다. 원궤도 속력은 거리의 제곱근에 반비례해 1/√2배다.';

const field = (x) => 1 / x ** 2,
  speed = (x) => 1 / Math.sqrt(x);
export const result = speed(2);

export default function draw() {
  return chart(
    [1, 6],
    [0, 1.2],
    'r / R',
    'ratio',
    fn(field, 1, 6),
    fn(speed, 1, 6, teal),
    dot([2, field(2)], 'g', blue),
    dot([2, speed(2)], 'v', teal),
    guide([2, 0.25], [2, speed(2)]),
  );
}
