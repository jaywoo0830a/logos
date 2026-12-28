import { box, edge, note, page, red, sky } from '../_kit.js';

export const title = '광로 길이와 투과율';
export const question = '0.01 M 색소의 몰 흡광계수가 50 L/(mol·cm)다. 광로가 1 cm에서 2 cm로 바뀌면 흡광도와 투과율은?';
export const solution = 'A=εcl은 0.5에서 1이 된다. T=10⁻ᴬ이므로 투과율은 31.62%에서 10%가 되어 기존 투과율의 제곱이다.';

const eps = 50,
  c = 0.01,
  T = (l) => 10 ** (-eps * c * l);
function beam(l, y) {
  const w = l * 1.4;
  return [
    box(-1.6, y - 0.65, w, 1.3, sky),
    edge([-4, y], [-1.6, y], red, 9),
    edge([-1.6 + w, y], [2.7, y], red, 9 * T(l)),
    note(3.55, y, (100 * T(l)).toFixed(1) + '%'),
    note(-1.6 + w / 2, y + 0.38, l + ' cm'),
  ];
}
export const result = T(2);

export default function draw() {
  return page(beam(1, 1.2), beam(2, -1.2));
}
