import { chart, fn, guide, note, shade, teal } from '../_kit.js';

export const title = '반응 거리와 제동 거리';
export const question = '20 m/s로 달리다 0.8 s 후부터 일정한 5 m/s²로 감속한다. 정지 시각과 총거리를 구하라.';
export const solution = '제동 시간 4 s와 반응 시간 0.8 s를 합치면 4.8 s다. 직사각형 16 m와 삼각형 40 m를 합쳐 56 m다.';

const speed = 20,
  delay = 0.8,
  brake = 5,
  stop = delay + speed / brake;
const v = (t) => speed - brake * Math.max(0, t - delay);
export const result = (speed * (stop + delay)) / 2;

export default function draw() {
  return chart(
    [0, 5],
    [0, 24],
    't (s)',
    'v (m/s)',
    shade(v, 0, delay),
    shade(v, delay, stop, 0, teal),
    fn(v, 0, stop),
    guide([delay, 0], [delay, speed]),
    note(0.4, 10, '16'),
    note(2.1, 6, '40'),
  );
}
