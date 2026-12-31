import React, { useEffect, useRef } from 'react';

export default function SpotlightAura({ motionEnabled }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let tx = window.innerWidth * 0.65;
    let ty = window.innerHeight * 0.35;
    let cx = tx;
    let cy = ty;
    let raf;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${cx - 320}px, ${cy - 320}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;
  return <div ref={ref} className="cursor-aura" aria-hidden="true" />;
}
