import { curve } from '@jaywoo0830a/logos';
import { blue, chart, dot, teal } from '../_kit.js';

export const title = '같은 사거리와 다른 정점';
export const question =
  '초기 속력 20 m/s로 수평면과 30°, 60°를 이루게 각각 발사한다. 공기 저항을 무시하고 출발과 도착 높이가 같을 때 두 사거리와 최고 높이의 비를 구하라. g=10 m/s²이다.';
export const solution = 'R=v²sin(2θ)/g이므로 사거리는 모두 20√3 m다. 정점은 5 m와 15 m로 높이 비가 1 대 3이다.';

const speed = 20,
  g = 10;
function flight(a, color) {
  const vx = speed * Math.cos(a),
    vy = speed * Math.sin(a),
    T = (2 * vy) / g;
  return [
    curve
      .parametric((t) => [vx * t, vy * t - (g * t * t) / 2])
      .on([0, T])
      .color(color)
      .stroke(2.6),
    dot([(vx * T) / 2, vy ** 2 / (2 * g)], Math.round((a * 180) / Math.PI) + '°', color),
  ];
}
export const result = (speed ** 2 * Math.sin(Math.PI / 3)) / g;

export default function draw() {
  return chart([0, 40], [0, 18], 'x (m)', 'y (m)', flight(Math.PI / 6, blue), flight(Math.PI / 3, teal));
}
