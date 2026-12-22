// Prediksi Random Forest. Pohon dilatih di notebook (scikit-learn) dan dibaca dari model.json:
// x <= t ke kiri, daun {p} berisi peluang tiap kelas.
type Node = { f: number; t: number; l: Node; r: Node } | { p: number[] };
export type Forest = { trees: Node[]; k: number };

/** Average class probabilities over all trees. */
export function proba(fo: Forest, x: number[]): number[] {
  const out = new Array(fo.k).fill(0);
  for (let node of fo.trees) {
    while (!('p' in node)) node = x[node.f] <= node.t ? node.l : node.r;
    node.p.forEach((v, i) => (out[i] += v / fo.trees.length));
  }
  return out;
}
