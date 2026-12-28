// README의 그림은 권장 예제와 같은 함수로 생성한다.
import { writeFileSync } from 'node:fs';
import { panels } from '../index.js';
import { figures as rotation } from '../examples/recommended/02-rotation.js';
import { figures as incline } from '../examples/recommended/03-incline.js';
import { figures as water } from '../examples/recommended/08-water.js';

const diagrams = [rotation, incline, water].map(([[, draw]]) => draw().compile());
const svg = panels(diagrams, { cols: 3, background: '#e2e9ee', gap: 6 }).toSVG();
writeFileSync(new URL('../docs/guides/science.svg', import.meta.url), svg);
