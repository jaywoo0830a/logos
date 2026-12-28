import { molecule } from '@jaywoo0830a/logos/chemistry';
import { guide, page } from '../_kit.js';

export const title = '도메인 객체와 표현을 분리하기';
export const question = '같은 CO₂를 두 번 정의하지 않고 전자쌍만 추가하려면?';
export const solution = '원자와 결합은 하나의 모델에 두고 표현을 바꿔 얻은 객체를 별도로 배치한다.';

const model = molecule('CO2').gap(0.4);
const lewis = model.representation('lewis');

export default function draw() {
  return page(model.translate(0, 1.2), lewis.translate(0, -1.2), guide([-3.5, 0], [3.5, 0]));
}
