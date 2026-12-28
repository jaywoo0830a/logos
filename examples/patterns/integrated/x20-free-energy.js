import { chart, dot, fn, red, shade, teal } from '../_kit.js';

export const title = '엔트로피와 자발성의 경계';
export const question = 'ΔH=36 kJ/mol, ΔS=120 J/(mol·K)가 일정하다. ΔG의 부호가 바뀌는 온도와 350 K에서의 ΔG는?';
export const solution =
  '단위를 통일하면 ΔG=36−0.12T다. 300 K에서 0이고 350 K에서는 −6 kJ/mol이다. 일정 온도와 압력에서 정방향이 유리하다.';

const H = 36,
  S = 120 / 1000,
  G = (T) => H - S * T;
export const result = G(350);

export default function draw() {
  return chart(
    [200, 450],
    [-20, 16],
    'T (K)',
    'ΔG (kJ/mol)',
    shade(G, 300, 450, 0, teal),
    fn(G, 200, 450),
    dot([H / S, 0], '300 K', red),
    dot([350, G(350)], '−6', teal, 8, 20),
  );
}
