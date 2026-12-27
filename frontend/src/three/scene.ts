import * as THREE from 'three';
import { placeOnGlobe, type Particle } from './globe';
import { sampleName, WIDTH, type NameDots } from './nameDots';
import { backdropFragment, backdropVertex, particleFragment, particleVertex } from './shaders';

const CAMERA_Z = 16;
const FOV = 28;
type RGB = [number, number, number];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB;

const PAGE = rgb('#eae8e2');
const INK = rgb('#22211e');
// Dots shift from ink to warm stone as the wave or the pointer passes
const STONE = rgb('#a08f70');

/**
 * One fixed canvas behind the whole page: a dotted backdrop and one set of
 * particles. They spell the name on the element with data-stage="name" and
 * form a sphere on data-stage="globe", whichever is nearer.
 */
export function createScene(canvas: HTMLCanvasElement) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const count = window.innerWidth < 800 ? 9000 : 18000;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
  camera.position.z = CAMERA_Z;

  const u = {
    uSize: { value: new THREE.Vector2(1, 1) }, uDpr: { value: 1 }, uTime: { value: 0 }, uScroll: { value: 0 },
    uPointer: { value: new THREE.Vector2(-999, -999) }, uPointerOn: { value: 0 },
    uColor: { value: new THREE.Vector3(...PAGE) }, uInk: { value: new THREE.Vector3(...INK) },
  };
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ vertexShader: backdropVertex, fragmentShader: backdropFragment, uniforms: u, depthTest: false, depthWrite: false }),
  );
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -1;
  scene.add(backdrop);

  const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const colour = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const size = new THREE.BufferAttribute(new Float32Array(count), 1).setUsage(THREE.DynamicDrawUsage);
  const cloud = new THREE.BufferGeometry();
  cloud.setAttribute('position', position);
  cloud.setAttribute('aColor', colour);
  cloud.setAttribute('aSize', size);
  const particleUniforms = { uPixels: { value: 1 }, uSolid: { value: 1 } };
  const particles = new THREE.Points(cloud, new THREE.ShaderMaterial({
    vertexShader: particleVertex, fragmentShader: particleFragment, uniforms: particleUniforms, transparent: true, depthWrite: false, depthTest: false,
  }));
  particles.frustumCulled = false;
  const group = new THREE.Group();
  group.add(particles);
  scene.add(group);

  const hues = new Float32Array(count);
  const target: Particle = { x: 0, y: 0, z: 0, size: 0, hue: 0 };
  let width = 0, height = 0, dpr = 1, time = 0, first = true, frame = 0, last = performance.now();
  let pointerX = 0, pointerY = 0, pointerSeen = false, touching = false, touchEnds = 0;
  let dots: NameDots | undefined;

  // The name gathers itself out of dust scattered across the screen
  for (let i = 0; i < count; i++) {
    position.array[i * 3] = (Math.random() - 0.5) * 11;
    position.array[i * 3 + 1] = (Math.random() - 0.5) * 7;
    position.array[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.getDrawingBufferSize(u.uSize.value);
    u.uDpr.value = dpr;
    particleUniforms.uPixels.value = u.uSize.value.y * 0.09;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointerSeen = true;
    touching = false;
    pointerX = e.clientX;
    pointerY = e.clientY;
  };
  // Touch events keep arriving while the page scrolls; pointer events stop
  const onTouch = (e: TouchEvent) => {
    touching = true;
    touchEnds = Infinity;
    pointerX = e.touches[0].clientX;
    pointerY = e.touches[0].clientY;
  };
  const onTouchEnd = () => { touchEnds = performance.now() + 350; }; // so a quick tap still shows

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = (rate: number) => (first || still.matches ? 1 : 1 - Math.exp(-dt * rate));
    if (!still.matches) time += dt;
    if (touching && now > touchEnds) touching = pointerSeen = false;
    const active = (pointerSeen || touching) && !still.matches ? 1 : 0;
    const lean = touching ? 0 : active;

    u.uTime.value = time;
    u.uScroll.value = window.scrollY;
    u.uPointer.value.set(pointerX, pointerY);
    u.uPointerOn.value += (active - u.uPointerOn.value) * ease(4);

    let stage: HTMLElement | undefined, rect: DOMRect | undefined, best = Infinity;
    document.querySelectorAll<HTMLElement>('[data-stage]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const distance = Math.abs(r.top + r.height / 2 - height / 2);
      if (distance < best) { best = distance; stage = el; rect = r; }
    });
    group.visible = !!stage && best < height * 1.4;

    if (stage && rect && group.visible) {
      const spelling = stage.dataset.stage === 'name';
      const unit = (2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / height;
      const x = (rect.left + rect.width / 2 - width / 2) * unit;
      const y = -(rect.top + rect.height / 2 - height / 2) * unit;
      const s = ((spelling ? rect.width : Math.min(rect.width, rect.height * 1.3)) * unit) / WIDTH;
      group.position.x += (x - group.position.x) * ease(7);
      group.position.y += (y - group.position.y) * ease(14);
      group.scale.setScalar(group.scale.x + (s - group.scale.x) * ease(7));
      const rx = spelling ? 0 : 0.2;
      const lookX = lean * (pointerY / height - 0.5), lookY = lean * (pointerX / width - 0.5);
      group.rotation.x += (rx + lookX * (spelling ? 0.12 : 0.3) - group.rotation.x) * ease(3);
      group.rotation.y += (lookY * (spelling ? 0.16 : 0.5) - group.rotation.y) * ease(3);
      particleUniforms.uSolid.value += ((spelling ? 1 : 0) - particleUniforms.uSolid.value) * ease(4);

      if (spelling && (!dots || dots.width !== stage.clientWidth || dots.height !== stage.clientHeight)) dots = sampleName(stage, count);
      const perPixel = WIDTH / rect.width;
      const cx = (pointerX - rect.left - rect.width / 2) * perPixel, cy = -(pointerY - rect.top - rect.height / 2) * perPixel;
      const reach = touching ? 1.25 : 0.62; // wide enough to show around a fingertip
      const dotSize = dots ? (dots.spacing * 1.08 * dpr * CAMERA_Z) / (particleUniforms.uPixels.value * s * 1.3) : 0;
      // A spoken wave crosses the name every few seconds
      const wave = ((time + 1.5) % 5.5) * 3.2 - 5;

      const P = position.array, C = colour.array, S = size.array;
      for (let i = 0; i < count; i++) {
        let arrive = 1;
        if (!spelling) {
          placeOnGlobe(i, count, time, target);
        } else if (dots) {
          // Spread neighbouring particles over the whole name, so it forms everywhere at once
          const n = (i * 7919) % count;
          if (n < dots.count) {
            const dx0 = dots.x[n], dy0 = dots.y[n];
            const amp = still.matches ? 0 : Math.exp(-((dx0 - wave) ** 2) * 2.2);
            target.x = dx0;
            target.y = dy0 + Math.sin(dx0 * 9 - time * 9) * 0.075 * amp;
            target.z = amp * 0.5;
            target.size = dotSize * (1 + amp * 0.18);
            target.hue = amp;
            if (active) {
              const dx = dx0 - cx, dy = dy0 - cy, d = Math.hypot(dx, dy);
              if (d < reach) {
                const push = (1 - d / reach) ** 2;
                const a = Math.atan2(dy, dx) + (((i * 0.618) % 1) - 0.5) * 1.6;
                target.x += Math.cos(a) * push * 0.75;
                target.y += Math.sin(a) * push * 0.75;
                target.z += push * 1.6 * ((i * 0.377) % 1);
                target.hue = Math.max(target.hue, Math.min(1, push * 2.2));
              }
            }
            arrive = Math.min(1, Math.max(0, time * 1.5 - (dx0 + WIDTH / 2) * 0.22));
          } else {
            target.size = 0;
          }
        }
        // Each particle travels at its own pace, so the name dissolves into the globe
        const k = still.matches ? 1 : Math.min(1, dt * ((spelling ? 4 : 2.2) + ((i * 0.618) % 1) * 5) * arrive);
        const o = i * 3;
        P[o] += (target.x - P[o]) * k;
        P[o + 1] += (target.y - P[o + 1]) * k;
        P[o + 2] += (target.z - P[o + 2]) * k;
        S[i] += (target.size - S[i]) * k;
        const h = (hues[i] += (target.hue - hues[i]) * k);
        for (let j = 0; j < 3; j++) C[o + j] = INK[j] + (STONE[j] - INK[j]) * h;
      }
      position.needsUpdate = colour.needsUpdate = size.needsUpdate = true;
      first = false;
    }
    renderer.render(scene, camera);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('touchstart', onTouch, { passive: true });
  window.addEventListener('touchmove', onTouch, { passive: true });
  window.addEventListener('touchend', onTouchEnd);
  window.addEventListener('touchcancel', onTouchEnd);
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('touchstart', onTouch);
    window.removeEventListener('touchmove', onTouch);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('touchcancel', onTouchEnd);
    [backdrop, particles].forEach((o) => { o.geometry.dispose(); (o.material as THREE.Material).dispose(); });
    renderer.dispose();
  };
}
