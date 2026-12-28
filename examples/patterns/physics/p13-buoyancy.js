import { arrow, blue, box, edge, ink, note, page, red, sky, teal } from '../_kit.js';

export const title = '떠 있는 물체와 추가 하중';
export const question =
  '부피 0.01 m³, 밀도 600 kg/m³인 물체가 물에 뜬다. 잠긴 비율과 완전히 잠기기 직전 추가할 수 있는 질량은? 물의 밀도는 1000 kg/m³다.';
export const solution = '밀도비가 0.6이므로 60%가 잠긴다. 최대 배수 질량 10 kg에서 자체 질량 6 kg을 빼면 4 kg이다.';

const rho = 600,
  water = 1000,
  V = 0.01,
  f = rho / water;
export const result = (water - rho) * V;

export default function draw() {
  return page(
    box(-4, -2.4, 8, 2.4, sky, blue),
    box(-1.3, -3 * f, 2.6, 3, '#ffe6bf', ink),
    edge([-4, 0], [4, 0], blue),
    note(0, -0.9, '60%'),
    arrow([2, -1.8], [2, 0], teal),
    arrow([-2, 1.8], [-2, 0], red),
  );
}
