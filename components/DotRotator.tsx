'use client';

import { useEffect, useState } from 'react';

// Auto-advances through `count` items every `intervalMs`, with manual dot nav.
// Auto-advance only runs while this component is mounted (i.e. its page is active).
export function useDotRotator(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count <= 1) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(timer);
  }, [count, intervalMs]);

  return { index, setIndex };
}

export function Dots({ count, index, onSelect, ariaLabel }: { count: number; index: number; onSelect: (i: number) => void; ariaLabel: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 36 }}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={ariaLabel}
          style={{
            width: 8, height: 8, borderRadius: '50%', border: 'none',
            background: i === index ? '#b68a4e' : '#d9d0bd', cursor: 'pointer', padding: 0,
            transition: 'background 300ms ease',
          }}
        />
      ))}
    </div>
  );
}
