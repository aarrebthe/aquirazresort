'use client';

import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [scale, setScale] = useState(1);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- pointer capability is only knowable client-side, post-mount
    setEnabled(true);

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onDown = () => setScale(0.7);
    const onUp = () => setScale(1);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: 28,
        height: 28,
        marginLeft: -14,
        marginTop: -14,
        border: '1px solid rgba(22,35,43,0.5)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'transform 150ms ease, border-color 200ms ease',
        transform: `scale(${scale})`,
        mixBlendMode: 'difference',
      }}
    />
  );
}
