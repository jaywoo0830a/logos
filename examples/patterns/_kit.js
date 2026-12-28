// 예제용 조판 규칙. 아래 모든 함수는 공개 Logos API만 사용한다.
import * as L from '@jaywoo0830a/logos';

export const ink = '#233b50',
  blue = '#1269a1',
  red = '#ba4629',
  teal = '#087866',
  gray = '#74899a',
  plum = '#734a92',
  sky = '#dceefa',
  mint = '#d8efe6';
export const seq = (n, make) => Array.from({ length: n }, (_, i) => make(i));
export const page = (...parts) =>
  L.scene()
    .size(640, 384)
    .view([-5, 5], [-3, 3])
    .equal()
    .add(...parts.flat(Infinity));
export const note = (x, y, text, color = ink, size = 17) =>
  L.annotate
    .text([x, y])
    .label(String(text))
    .color(color)
    .font(size)
    .anchor('middle')
    .offset(0, size * 0.32);
export const dot = (p, label = '', color = blue, dx = 8, dy = -9) =>
  L.toPoint(p).dot().color(color).label(label, { dx, dy });
export const edge = (a, b, color = ink, width = 2) => L.segment(a, b).color(color).stroke(width);
export const guide = (a, b, color = gray) => edge(a, b, color, 1.4).dash([5, 5]);
export const arrow = (a, b, color = red) => L.annotate.arrow(a, b).color(color).stroke(2);
export const disk = (p, r, fill = sky, color = blue) =>
  L.circle.center(L.toPoint(p)).radius(r).fill(fill).color(color).stroke(1.8);
export const face = (pts, fill = sky, color = blue) =>
  L.polygon(...pts.map((p) => L.toPoint(p)))
    .fill(fill)
    .color(color)
    .stroke(1.8);
export const box = (x, y, w, h, fill = sky, color = blue) =>
  face(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    fill,
    color,
  );
export const fn = (f, a, b, color = blue) => L.curve.fn(f).on([a, b]).color(color).stroke(2.6);
export const shade = (f, a, b, base = 0, color = blue) => L.region.between(f, base, [a, b]).fill(color).opacity(0.17);
export const path = (pts, color = blue, width = 2) => pts.slice(1).map((p, i) => edge(pts[i], p, color, width));
export const mark = (x, y, label = '', color = red, dx = 9, dy = -10) => [
  guide([x, y], [x, 0], color),
  dot([x, y], label, color, dx, dy),
];

// 그래프에는 데이터 좌표를 그대로 쓴다. 축 이름과 눈금 여백은 범위에서 계산한다.
export function chart([a, b], [c, d], xlabel, ylabel, ...parts) {
  const w = b - a,
    h = d - c;
  const label = (n) => String(+n.toPrecision(4));
  const ticks = [];
  for (let i = 0; i <= 5; i++) {
    const x = a + (i * w) / 5;
    ticks.push(edge([x, c], [x, d], '#dce4e9', 1), note(x, c - h * 0.065, label(x), gray, 13));
  }
  for (let i = 0; i <= 4; i++) {
    const y = c + (i * h) / 4;
    ticks.push(
      edge([a, y], [b, y], '#dce4e9', 1),
      L.annotate.text([a, y]).label(label(y)).anchor('end').offset(-11, 4).color(gray).font(13),
    );
  }
  const axes = [edge([a, c], [b, c], ink, 1.4), edge([a, c], [a, d], ink, 1.4)];
  if (c < 0 && d > 0) axes.push(edge([a, 0], [b, 0], gray, 1.3));
  if (a < 0 && b > 0) axes.push(edge([0, c], [0, d], gray, 1.3));
  return L.scene()
    .size(640, 384)
    .equal(false)
    .view([a - w * 0.15, b + w * 0.08], [c - h * 0.21, d + h * 0.15])
    .add(
      ticks,
      axes,
      note((a + b) / 2, c - h * 0.15, xlabel, ink, 16),
      note(a + w * 0.08, d + h * 0.08, ylabel, ink, 16),
      ...parts.flat(Infinity),
    );
}

// 범주 자료의 높이는 공통 0선과 단일 축척을 기준으로 한다.
export function bars(names, values, unit, focus = -1) {
  const step = 8 / names.length,
    max = Math.max(...values);
  return page(
    edge([-4.35, -1.9], [4.35, -1.9]),
    note(0, 2.59, unit, ink, 16),
    values.map((v, i) => {
      const x = -4 + (i + 0.5) * step,
        h = (3.65 * v) / max;
      return [
        box(x - 0.32 * step, -1.9, 0.64 * step, h, i === focus ? '#fbe4d2' : sky, i === focus ? red : blue),
        note(x, h - 1.6, +v.toPrecision(4), i === focus ? red : blue, 15),
        note(x, -2.25, names[i], ink, 15),
      ];
    }),
  );
}

// 개수 모형에서 점 1개는 문제에 명시한 양을 뜻한다.
export function vessel(x, level, colors, caption) {
  const top = -1.75 + 3.35 * level;
  const rows = Math.ceil(colors.length / 4);
  return L.group(
    box(x - 1.25, -1.75, 2.5, top + 1.75, sky, sky),
    path(
      [
        [x - 1.25, 2],
        [x - 1.25, -1.75],
        [x + 1.25, -1.75],
        [x + 1.25, 2],
      ],
      ink,
    ),
    edge([x - 1.25, top], [x + 1.25, top], blue),
    colors.map((color, i) =>
      disk([x - 0.9 + 0.6 * (i % 4), -1.75 + ((Math.floor(i / 4) + 0.5) * (top + 1.75)) / rows], 0.125, color, color),
    ),
    note(x, -2.25, caption),
  );
}
