import { bars } from '../_kit.js';

export const title = '연속 희석의 농도와 물질량';
export const question =
  '0.8 M 용액 25 mL를 100 mL로 희석한 뒤 그중 10 mL를 다시 50 mL로 희석한다. 최종 농도와 용질 몰수는?';
export const solution =
  '첫 농도는 0.2 M이고 두 번째는 0.04 M이다. 최종 몰수는 0.04×0.05=0.002 mol이다. 막대 높이는 농도다.';

const initial = 0.8,
  first = (initial * 25) / 100,
  final = (first * 10) / 50;
export const result = final * 0.05;

export default function draw() {
  return bars(['Start', '100 mL', '50 mL'], [initial, first, final], 'Concentration (mol/L)', 2);
}
