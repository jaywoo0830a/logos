// 수학 모드에 들어가는 짧은 교과서 라벨. TeX로 작성된 식은 그대로 통과시킨다.
const symbols = {
  '°': '^\\circ',
  '′': "'",
  ℓ: '\\ell{}',
  θ: '\\theta{}',
  Δ: '\\Delta{}',
  '−': '-',
  '×': '\\times{}',
  '⊥': '\\perp{}',
};
export function texLabel(text) {
  return String(text ?? '')
    .replace(/[°′ℓθΔ−×⊥]/g, (c) => symbols[c])
    .replace(/[₀-₉]+/g, (digits) => '_{' + [...digits].map((c) => c.charCodeAt(0) - 0x2080).join('') + '}');
}
