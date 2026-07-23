'use client';

import { useEffect, useRef, useState } from 'react';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Animates a set of numbers from 0 to their targets once per mount
// (ease-out-cubic, ~1.7s) — mirrors the reference's per-page-visit counters.
export function useCounters(targets: number[], durationMs = 1700) {
  const [values, setValues] = useState<number[]>(() => targets.map(() => 0));
  const targetsRef = useRef(targets);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const e = easeOutCubic(p);
      setValues(targetsRef.current.map((t) => Math.round(t * e)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return values;
}

export function formatNumber(n: number) {
  return n.toLocaleString('pt-BR');
}
