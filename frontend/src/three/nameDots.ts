/** Dot positions that spell the heading, in units where the heading is WIDTH wide. */
export const WIDTH = 6.7;
export type NameDots = { x: Float32Array; y: Float32Array; count: number; spacing: number; width: number; height: number };

export function sampleName(heading: HTMLElement, max: number): NameDots {
  const width = heading.clientWidth, height = heading.clientHeight;
  const style = getComputedStyle(heading);
  const fontSize = parseFloat(style.fontSize);
  const lines = [...heading.querySelectorAll<HTMLElement>('.name-line')].map((l) => l.textContent ?? '');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.font = `800 ${fontSize}px ${style.fontFamily}`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = style.letterSpacing;
  lines.forEach((line, i) => ctx.fillText(line, 0, (height / lines.length) * (i + 0.84)));
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const inked = (x: number, y: number) => pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 120;

  let area = 0;
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 120) area++;
  // Staggered rows; widen the spacing until the dots fit the budget
  let spacing = Math.max(2, Math.sqrt(area / (max * 0.866)));
  for (;;) {
    const xs: number[] = [], ys: number[] = [];
    const row = spacing * 0.866;
    for (let r = 0, y = row / 2; y < height; r++, y += row) {
      for (let x = r % 2 ? spacing / 2 : 0; x < width; x += spacing) if (inked(x, y)) { xs.push(x); ys.push(y); }
    }
    if (xs.length <= max) {
      const unit = WIDTH / width;
      return {
        x: Float32Array.from(xs, (x) => (x - width / 2) * unit),
        y: Float32Array.from(ys, (y) => (height / 2 - y) * unit),
        count: xs.length, spacing, width, height,
      };
    }
    spacing *= 1.02;
  }
}
