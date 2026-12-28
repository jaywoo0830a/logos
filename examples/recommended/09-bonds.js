import { scene, annotate } from '@jaywoo0830a/logos';
import { molecule } from '@jaywoo0830a/logos/chemistry';

function bonds() {
  const rows = [
    ['H2', 'H₂', 1.75],
    ['CO2', 'CO₂', 0],
    ['N2', 'N₂', -1.75],
  ];
  const fig = scene().size(640, 384).equal().view([-5, 5], [-3, 3]);
  return fig.add(
    rows.flatMap(([name, label, y]) => [
      annotate.text([-3.3, y]).label(label).offset(0, 6).font(18).color('#48617b'),
      molecule(name).representation('lewis').gap(0.37).translate(0.7, y),
    ]),
  );
}
export const figures = [['09-bonds', bonds, '화학 · 단일 결합, 이중 결합, 삼중 결합']];
