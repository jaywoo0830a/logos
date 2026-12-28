import { blue, chart, dot, fn, red } from '../_kit.js';

export const title = '완충 용액의 조성 변화';
export const question =
  'pKa=5인 약산과 짝염기가 각각 10 mmol인 용액에 강산 2 mmol이 들어간다. 변화 전후의 pH를 계산하라.';
export const solution =
  '짝염기는 8 mmol, 약산은 12 mmol이 된다. 헨더슨–하셀바흐 식으로 pH는 5에서 5+log(8/12)≈4.824로 낮아진다.';

const acid = 10,
  base = 10,
  pH = (x) => 5 + Math.log10((base - x) / (acid + x));
export const result = pH(2);

export default function draw() {
  return chart(
    [0, 8],
    [3.8, 5.2],
    'Added acid (mmol)',
    'pH',
    fn(pH, 0, 8),
    dot([0, pH(0)], '5', blue),
    dot([2, pH(2)], '4.824', red),
  );
}
