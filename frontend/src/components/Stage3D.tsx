import { useEffect, useRef } from 'react';

const Stage3D = () => {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import('@/three/scene')
      .then(async ({ createScene }) => {
        await document.fonts.load('800 100px "Anybody Variable"');
        if (!cancelled && canvas.current) dispose = createScene(canvas.current);
      })
      .catch((err) => {
        console.warn('3D scene unavailable:', err);
        document.documentElement.classList.add('no-scene'); // shows the name as plain text
      });
    return () => { cancelled = true; dispose?.(); };
  }, []);

  return <canvas ref={canvas} className="scene" aria-hidden="true" />;
};

export default Stage3D;
