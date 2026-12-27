import { useEffect, useRef } from 'react';
import { skills } from '@/data/profile';

const labels = skills.flatMap((s, group) => s.items.map((text) => ({ text: text.replace(/ \(.*\)/, '').replace('Document Chunking & Retrieval', 'Chunking'), group })));
// Even spacing over a sphere. The stride spreads each group around the globe.
const points = labels.map((_, i) => {
  const k = (i * 17) % labels.length;
  const y = 1 - (2 * (k + 0.5)) / labels.length;
  const r = Math.sqrt(1 - y * y), a = k * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** Decorative: the same skills are listed as text beside it. Drag to spin. */
const SkillGlobe = ({ active }: { active: number }) => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const tags = [...el.children] as HTMLElement[];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, spin = 0, tilt = -0.25, speed = 0.22, last = 0, dragging = false, px = 0, py = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dragging) {
        speed += ((still.matches ? 0 : 0.22) - speed) * Math.min(1, dt * 1.5);
        spin += speed * dt;
      }
      const R = Math.min(el.clientWidth, el.clientHeight * 1.3) * 0.41;
      const cs = Math.cos(spin), sn = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
      points.forEach(([x, y, z], i) => {
        const x1 = x * cs + z * sn, z1 = z * cs - x * sn;
        const y2 = y * ct - z1 * st, z2 = z1 * ct + y * st;
        const near = (z2 + 1) / 2;
        tags[i].style.transform = `translate(-50%, -50%) translate(${(x1 * R).toFixed(1)}px, ${(-y2 * R).toFixed(1)}px) scale(${(0.62 + near * 0.5).toFixed(3)})`;
        tags[i].style.setProperty('--near', (0.12 + near * near * 0.88).toFixed(3));
        tags[i].style.zIndex = String(Math.round(near * 100));
      });
      frame = requestAnimationFrame(draw);
    };
    const down = (e: PointerEvent) => { dragging = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = (e.clientX - px) * 0.006;
      spin += dx; speed = dx * 40;
      tilt = Math.max(-1, Math.min(1, tilt + (e.clientY - py) * 0.004));
      px = e.clientX; py = e.clientY;
    };
    const up = () => { dragging = false; };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(draw); }
    });
    seen.observe(el);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <div ref={root} className={`globe ${active >= 0 ? 'has-active' : ''}`} aria-hidden="true">
      {labels.map((l) => <span key={l.text} className={l.group === active ? 'on' : ''}>{l.text}</span>)}
    </div>
  );
};

export default SkillGlobe;
