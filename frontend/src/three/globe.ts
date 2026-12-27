export type Particle = { x: number; y: number; z: number; size: number; hue: number };

/** Skills: a faint, slowly breathing shell for the skill names to sit on. */
export function placeOnGlobe(i: number, n: number, t: number, p: Particle) {
  const y = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - y * y), a = i * 2.399963 + t * 0.12;
  const r = 2.45 + Math.sin(a * 3 + y * 6 + t) * 0.05;
  p.x = Math.cos(a) * q * r;
  p.y = y * r;
  p.z = Math.sin(a) * q * r;
  p.size = i % 6 === 0 ? 0 : 0.27;
  p.hue = 0.8 + y * 0.2;
}
