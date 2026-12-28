import { blue, chart, dot, edge, note, red, teal } from '../_kit.js';

export const title = '상변화 구간의 에너지 수지';
export const question =
  '녹는점 0°C인 얼음 10 g을 0°C 물로 녹인 뒤 20°C까지 데운다. 융해열 334 J/g, 비열 4.2 J/(g·K), 열원 20 W일 때 두 단계의 시간은?';
export const solution = '융해에 3340 J로 167초, 온도 상승에 840 J로 42초가 걸린다. 열손실을 무시하면 총 209초다.';

const power = 20,
  m = 10,
  melt = (m * 334) / power,
  finish = melt + (m * 4.2 * 20) / power;
export const result = finish;

export default function draw() {
  return chart(
    [0, 225],
    [-5, 25],
    't (s)',
    'T (°C)',
    edge([0, 0], [melt, 0], blue, 4),
    edge([melt, 0], [finish, 20], red, 3),
    dot([melt, 0], '167 s', teal, -45, -10),
    note(65, 4, 'Ice + water', blue),
  );
}
