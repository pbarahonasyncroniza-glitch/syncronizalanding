// Deja el .glb del 4D listo para la landing: solo lo cercano a la obra,
// simplificado, cuantizado y comprimido con meshopt.
import { NodeIO, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, flatten, join, weld, simplify, quantize, meshopt, prune, resample } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
const [,, ent, sal, radioS] = process.argv;
const radio = Number(radioS || 260);
await MeshoptEncoder.ready; await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(ent);
const nombres = new Map();
// Fuera: los autos y todo lo que queda lejos de la obra (centro = origen del export).
for (const n of doc.getRoot().listNodes()) {
  const nm = (n.getName() || '');
  if (/transito|auto|bici/i.test(nm)) { n.dispose(); continue; }
}
for (const n of doc.getRoot().listNodes()) {
  const m = n.getMesh(); if (!m) continue;
  const b = getBounds(n);
  const cx = (b.min[0] + b.max[0]) / 2, cz = (b.min[2] + b.max[2]) / 2;
  const lejos = Math.hypot(cx, cz) > radio && Math.min(Math.abs(b.min[0]), Math.abs(b.max[0])) > radio;
  nombres.set(n.getName(), (nombres.get(n.getName()) || 0) + 1);
  if (lejos) n.dispose();
}
// La obra en color hormigón: los colores del IFC (rojos, azules) no dicen nada a quien mira.
for (const m of doc.getRoot().listMaterials()) {
  if (/^(Otros_|Hormigon_Syncroniza)/.test(m.getName() || '')) m.setBaseColorFactor([0.51, 0.49, 0.45, 1]).setRoughnessFactor(0.9).setMetallicFactor(0).setDoubleSided(true);
}
await doc.transform(prune(), dedup(), flatten(), join(), weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.5, error: 0.002 }),
  quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }), prune());
await io.write(sal, doc);
console.log([...nombres.entries()].slice(0, 40));
