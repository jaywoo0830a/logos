import { chart, dot, fn, red } from '../_kit.js';

export const title = '아레니우스 직선과 활성화 에너지';
export const question =
  '300 K에서 330 K로 높이자 속도상수가 4배가 되었다. 빈도인자가 일정하고 R=8.31 J/(mol·K)일 때 활성화 에너지와 ln k 대 1/T의 기울기를 구하라.';
export const solution =
  'ln4=(Eₐ/R)(1/300−1/330)에서 Eₐ≈38.0 kJ/mol이다. 1/T에 대한 기울기는 −Eₐ/R≈−4575 K다. 그림의 가로축은 1000/T다.';

const R = 8.31,
  E = (R * Math.log(4)) / (1 / 300 - 1 / 330),
  logRate = (x) => (E / R) * (1 / 300 - x / 1000);
export const result = E / 1000;

export default function draw() {
  return chart(
    [2.9, 3.5],
    [-1, 2.2],
    '1000 / T',
    'ln(k/k₃₀₀)',
    fn(logRate, 2.9, 3.5),
    [300, 330].map((T) => dot([1000 / T, logRate(1000 / T)], T + ' K', red)),
  );
}
