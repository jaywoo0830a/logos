// 결합 그래프와 그 표현을 분리한다. 분자식으로 구조나 전자 배치를 추정하지 않는다.
import { Component, xyOf } from '../../core/component.js';
import { radians, positive } from '../../core/measure.js';
import { point } from '../../shapes/point.js';
import { segment } from '../../shapes/segment.js';
import { annotate } from '../../annotate.js';

const atom = (symbol, at, pairs = []) => ({ symbol, at, pairs });
const half = radians('104.5°') / 2;
const hx = 2 * Math.sin(half),
  hy = -2 * Math.cos(half);
const examples = {
  H2O: {
    atoms: { O: atom('O', [0, 0], ['55°', '125°']), H1: atom('H', [-hx, hy]), H2: atom('H', [hx, hy]) },
    bonds: [
      ['O', 'H1'],
      ['O', 'H2'],
    ],
  },
  CO2: {
    atoms: { C: atom('C', [0, 0]), O1: atom('O', [-2, 0], ['120°', '240°']), O2: atom('O', [2, 0], ['60°', '300°']) },
    bonds: [
      ['O1', 'C', 2],
      ['C', 'O2', 2],
    ],
  },
  N2: {
    atoms: { N1: atom('N', [-1, 0], ['180°']), N2: atom('N', [1, 0], [0]) },
    bonds: [['N1', 'N2', 3]],
  },
  H2: { atoms: { H1: atom('H', [-1, 0]), H2: atom('H', [1, 0]) }, bonds: [['H1', 'H2']] },
  CH4: {
    atoms: {
      C: atom('C', [0, 0]),
      H1: atom('H', [0, 1.6]),
      H2: atom('H', [1.6, 0]),
      H3: atom('H', [0, -1.6]),
      H4: atom('H', [-1.6, 0]),
    },
    bonds: [
      ['C', 'H1'],
      ['C', 'H2'],
      ['C', 'H3'],
      ['C', 'H4'],
    ],
  },
};
const palette = { O: '#bb392b', C: '#203951', N: '#175fa1', H: '#385571', Cl: '#087763' };

function graph(source) {
  if (!source?.atoms || !Array.isArray(source.bonds)) throw new TypeError('Expected {atoms, bonds}');
  const atoms = Object.create(null);
  for (const [id, a] of Object.entries(source.atoms)) {
    if (!id || !/^[A-Z][a-z]?$/.test(a?.symbol) || !Array.isArray(a.pairs ?? []))
      throw new TypeError('Invalid atom: ' + id);
    atoms[id] = { symbol: a.symbol, at: xyOf(a.at), pairs: (a.pairs ?? []).map(radians) };
  }
  if (!Object.keys(atoms).length) throw new RangeError('Expected at least one atom');
  const seen = new Set();
  const bonds = source.bonds.map((b) => {
    if (!Array.isArray(b) || b.length < 2 || b.length > 3) throw new TypeError('Expected [from, to, order?]');
    const [from, to, order = 1] = b;
    if (
      typeof from !== 'string' ||
      typeof to !== 'string' ||
      !atoms[from] ||
      !atoms[to] ||
      from === to ||
      ![1, 2, 3].includes(order)
    )
      throw new RangeError('Invalid bond: ' + b);
    const key = JSON.stringify([from, to].sort());
    if (seen.has(key)) throw new RangeError('Duplicate bond: ' + b);
    seen.add(key);
    const [x, y] = atoms[from].at,
      [u, v] = atoms[to].at;
    const length = positive(Math.hypot(u - x, v - y), 'bond length');
    return { from, to, order, length, dx: (u - x) / length, dy: (v - y) / length };
  });
  return { atoms, bonds };
}

function bondLines({ atoms, gap, color, stroke }, bond) {
  const { from, to, order, length, dx, dy } = bond;
  if (2 * gap >= length) throw new RangeError('Bond too short for atom clearance. Reduce .gap() or spread atoms.');
  const at = (id, t, k) => {
    const [x, y] = atoms[id].at;
    return [x + dx * t - dy * k, y + dy * t + dx * k];
  };
  return Array.from({ length: order }, (_, i) => {
    const k = (i - (order - 1) / 2) * gap * 0.46;
    return segment(at(from, gap, k), at(to, -gap, k))
      .stroke(stroke ?? 2.1)
      .color(color ?? '#30475e');
  });
}

function pairDots({ at: [x, y], pairs }, gap, color) {
  return pairs.flatMap((a) => {
    const dx = Math.cos(a),
      dy = Math.sin(a);
    return [-1, 1].map((s) =>
      point(x + gap * (dx - s * dy * 0.23), y + gap * (dy + s * dx * 0.23))
        .dot()
        .size(2.5)
        .color(color),
    );
  });
}

export class Molecule extends Component {
  constructor(source) {
    super('molecule', { ...graph(source), gap: 0.32, representation: 'structural' });
  }
  representation(value) {
    if (!['structural', 'lewis'].includes(value)) throw new RangeError('Expected structural or lewis');
    return this.set({ representation: value });
  }
  gap(r) {
    return this.set({ gap: positive(r, 'gap') });
  }
  anchors() {
    return Object.fromEntries(Object.entries(this.conf.atoms).map(([id, a]) => [id, a.at]));
  }
  parts() {
    const c = this.conf,
      parts = c.bonds.flatMap((b) => bondLines(c, b));
    for (const a of Object.values(c.atoms)) {
      const color = c.color ?? palette[a.symbol] ?? '#203951';
      const font = c.font ?? 24;
      parts.push(
        annotate
          .text(a.at)
          .label(a.symbol)
          .font(font)
          .bold()
          .anchor('middle')
          .offset(0, 0.33 * font)
          .color(color),
      );
      if (c.representation === 'lewis') parts.push(...pairDots(a, c.gap, color));
    }
    return parts;
  }
}

export function molecule(value) {
  if (typeof value !== 'string') return new Molecule(value);
  if (!Object.hasOwn(examples, value))
    throw new RangeError('Unknown molecule: ' + value + '. Supply {atoms, bonds} for a custom diagram.');
  return new Molecule(examples[value]);
}
