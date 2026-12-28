import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scene, quantity, segment, group, annotate } from '@jaywoo0830a/logos';
import {
  inclinedPlane,
  block,
  force,
  freeBody,
  pendulum,
  pulley,
  overPulley,
  spring,
} from '@jaywoo0830a/logos/physics';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ≠ ' + b);
const dot = ([a, b], [x, y]) => a * x + b * y;
test('접촉점과 수직항력은 경사각과 위치에 따라 달라진다', () => {
  for (const deg of [-38, 0, 30, 68]) {
    const plane = inclinedPlane()
      .angle(deg + '°')
      .length(9)
      .at([-2, 1]);
    const body = block().on(plane, 0.35).size(1, 0.7).mass(quantity(2000, 'g'));
    near(segment(body.anchor('bottom'), plane.pointAt(0.35)).length(), 0);
    near(segment(body.anchor('bottom'), body.anchor('center')).length(), 0.35);
    const t = (deg * Math.PI) / 180;
    const tangent = [Math.cos(t), Math.sin(t)],
      normal = [-tangent[1], tangent[0]];
    const N = force.normal(body, { g: 10 }),
      W = force.gravity(body, { g: 10 });
    near(N.magnitude, 20 * Math.cos(t));
    near(dot(N.vector, tangent), 0);
    near(dot(force.resultant(N, W).vector, normal), 0);
    near(dot(force.resultant(N, W).vector, tangent), -20 * Math.sin(t));
    for (const motion of ['forward', 'backward']) {
      const f = force.friction(body, { g: 10, mu: 0.3, motion });
      near(dot(f.vector, normal), 0);
      near(dot(f.vector, tangent), 0.3 * N.magnitude * (motion === 'forward' ? -1 : 1));
    }
  }
});
test('힘의 합성과 도면 축척은 독립적이다', () => {
  const body = block().at([1, 2]);
  const a = force.applied([0, 0], quantity(3000, 'mN'), 0),
    b = force.applied([0, 0], 0, 4);
  const sum = force.resultant(a.perNewton(2), b);
  assert.deepEqual(sum.vector, [3, 4]);
  near(sum.magnitude, 5);
  assert.deepEqual(sum.perNewton(2).anchor('tip').coords, [6, 8]);
  const [arrow] = freeBody(body, [sum], { perNewton: 1 }).toIR();
  assert.equal(arrow.data.x2, 4);
  assert.equal(arrow.data.y2, 6);
  assert.deepEqual(a.anchor('tail').coords, [0, 0]);
  assert.deepEqual(force.resultant(a, force.applied([0, 0], -3, 0)).toIR(), []);
});
test('부적절한 단위, 접촉 조건, 마찰 방향은 조용히 그리지 않는다', () => {
  const plane = inclinedPlane();
  const b = block().on(plane);
  assert.throws(() => block().mass(-1), /mass/);
  assert.throws(() => block().mass(quantity(10, 'N')), /convert/);
  assert.throws(() => force.applied([1, 1], 0, quantity(1, 'kg')), /convert/);
  assert.throws(() => plane.angle(30), /radians/);
  assert.throws(() => plane.angle('90°'), /Incline/);
  assert.throws(() => plane.pointAt(1.01), /fraction/);
  assert.throws(() => force.normal(block()), /Contact/);
  assert.throws(() => force.normal(b.translate(0, 1)), /rest/);
  assert.throws(() => force.friction(b, { mu: 0.2 }), /motion/);
  assert.throws(() => force.friction(b, { mu: -0.2, motion: 'forward' }), /mu/);
  assert.throws(() => force.gravity(b, { g: 0 }), /positive/);
});
test('도르래와 용수철의 끝점은 연결한 앵커와 일치한다', () => {
  const wheel = pulley([1, 2]).radius(1.2);
  const [left, arc, right] = overPulley(wheel, [-0.2, -3], [2.2, -2]);
  const ops = arc.toIR()[0].data.ops;
  near(ops[0].x, right.a.x);
  near(ops.at(-1).x, left.b.x);
  near(ops[32].y, wheel.anchor('top').y);
  const coil = spring(left.a, right.b).turns(7);
  assert.deepEqual(coil.anchor('start').coords, left.a.coords);
  assert.deepEqual(coil.anchor('end').coords, right.b.coords);
  assert.equal(coil.parts().length, 17);
  assert.throws(() => spring([0, 0], [0, 0]), /distinct/);
  assert.throws(() => coil.turns(0), /turns/);
  assert.doesNotMatch(scene().add(group(wheel, coil)).compile().toSVG(), /NaN|Infinity/);
});
test('훅의 법칙: 신장과 압축의 부호, 단위와 축 방향', () => {
  const config = { stiffness: quantity(0.2, 'N/cm'), extension: quantity(10, 'cm') };
  near(force.hooke([0, 0], config).vector[0], -2);
  near(force.hooke([0, 0], { ...config, extension: -0.1, angle: '90°' }).vector[1], 2);
  assert.throws(() => force.hooke([0, 0], { ...config, extension: quantity(1, 'kg') }), /convert/);
});
test('진자의 소각 근사 주기는 도면의 축척과 무관하다', () => {
  const p = pendulum([2, 3]).length(quantity(100, 'cm')).angle('30°').perMeter(2);
  near(p.anchor('bob').x, 3);
  near(p.anchor('bob').y, 3 - Math.sqrt(3));
  near(p.smallAnglePeriod(), (2 * Math.PI) / Math.sqrt(9.81));
  near(p.perMeter(5).smallAnglePeriod(), p.smallAnglePeriod());
  assert.throws(() => p.length(quantity(1, 's')), /convert/);
});
test('래스터 화살촉은 위쪽 화살표의 축에 대해 좌우 대칭이다', async (t) => {
  let Resvg;
  try {
    ({ Resvg } = await import('@resvg/resvg-js'));
  } catch {
    return t.skip('resvg unavailable');
  }
  const svg = scene()
    .view([-1, 1], [-1, 1])
    .size(100, 100)
    .add(annotate.arrow([0, 0], [0, 0.6]).stroke(2).color('#ff0000'))
    .compile()
    .toSVG({ safe: true });
  const { pixels } = new Resvg(svg, { font: { loadSystemFonts: false } }).render();
  const red = (x, y) => pixels[(y * 100 + x) * 4 + 1] < 90;
  assert.ok(red(45, 31) && red(54, 31), '양쪽 날개가 모두 끝점 뒤에 있어야 함');
  assert.ok(!red(45, 20) && !red(54, 20), '끝점 옆에 수평 날개가 없어야 함');
});
