import { chart, edge, fn, guide, mark, red, teal } from '../_kit.js';

export const title = '냉각과 석출량';
export const question =
  '가상 물질의 용해도는 물 100 g당 20°C에서 30 g, 60°C에서 70 g이며 선형이다. 물 150 g의 60°C 포화 용액을 30°C까지 식히면 몇 g이 석출되는가?';
export const solution =
  '30°C에서 용해도는 40이다. 처음 105 g 중 60 g만 녹아 남으므로 45 g이 석출된다. 증발은 무시한다.';

const s = (t) => 30 + (t - 20),
  water = 150;
export const result = ((s(60) - s(30)) * water) / 100;

export default function draw() {
  return chart(
    [10, 60],
    [0, 80],
    'T (°C)',
    'g / 100 g',
    fn(s, 20, 60),
    mark(30, s(30), '40'),
    mark(60, s(60), '70', teal, -28, -10),
    edge([30, 40], [30, 70], red),
    guide([30, 70], [60, 70]),
  );
}
