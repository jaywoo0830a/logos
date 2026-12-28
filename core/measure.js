// 단위는 물리량에만 붙인다. 도면 좌표와 px는 명시적인 축척을 거쳐야 한다.
const units = new Map([
  ['kg', ['mass', 1]],
  ['g', ['mass', 1e-3]],
  ['m', ['length', 1]],
  ['cm', ['length', 1e-2]],
  ['mm', ['length', 1e-3]],
  ['s', ['time', 1]],
  ['ms', ['time', 1e-3]],
  ['N/m', ['stiffness', 1]],
  ['N/cm', ['stiffness', 100]],
  ['N', ['force', 1]],
  ['mN', ['force', 1e-3]],
  ['kN', ['force', 1e3]],
  ['m/s²', ['acceleration', 1]],
  ['m/s^2', ['acceleration', 1]],
  ['rad', ['angle', 1]],
  ['deg', ['angle', Math.PI / 180]],
  ['°', ['angle', Math.PI / 180]],
]);

function definition(unit) {
  if (!units.has(unit)) throw new RangeError('Unsupported unit: ' + unit);
  return units.get(unit);
}

export function finite(value, name) {
  if (!Number.isFinite(value)) throw new TypeError(name + ' must be a finite number');
  return value;
}

export function positive(value, name) {
  if (finite(value, name) <= 0) throw new RangeError(name + ' must be positive');
  return value;
}

class Quantity {
  constructor(value, unit) {
    this.value = finite(value, 'value');
    this.unit = unit;
    this.dimension = definition(unit)[0];
    Object.freeze(this);
  }
  to(unit) {
    const [dimension, scale] = definition(unit);
    if (dimension !== this.dimension) throw new TypeError('Cannot convert ' + this.unit + ' to ' + unit);
    return quantity(this.value * (definition(this.unit)[1] / scale), unit);
  }
  toString() {
    return this.value + ' ' + this.unit;
  }
}

export function quantity(value, unit) {
  return new Quantity(value, unit);
}

export function inUnit(value, unit) {
  return value instanceof Quantity ? value.to(unit).value : finite(value, unit);
}

// 기존 point.polar 규약과 동일하게 숫자는 rad, 도 단위에는 ° 또는 deg를 명시한다.
export function radians(value) {
  if (typeof value === 'string') {
    const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(?:°|deg)$/.exec(value.trim());
    if (!match) throw new TypeError('Expected radians or degrees such as "30°"');
    return quantity(Number(match[1]), 'deg').to('rad').value;
  }
  return inUnit(value, 'rad');
}
