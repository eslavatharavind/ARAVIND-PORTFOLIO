import { useEffect, useState } from 'react';

const words = ['voice AI apps', 'LLM apps', 'RAG systems', 'DM automation'];

/** Swaps words letter by letter, like a departures board. */
const RollingWords = () => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setN((v) => v + 1), 2800);
    return () => clearInterval(id);
  }, []);
  const word = words[n % words.length];
  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span className="rolling" aria-hidden="true" key={n}>
        {[...word].map((ch, i) => <span key={i} style={{ animationDelay: `${i * 28}ms` }}>{ch === ' ' ? '\u00a0' : ch}</span>)}
      </span>
    </>
  );
};

export default RollingWords;
