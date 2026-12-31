import React, { useRef } from 'react';

/**
 * Wraps a grid container so its 1px seams illuminate with a warm coral radial
 * beam that tracks the cursor across all neighboring cells simultaneously.
 * Uses direct DOM CSS variables & data attributes (no React re-render on move).
 */
export function LaserGrid({ children, className = '', motionEnabled = true }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (!motionEnabled) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - r.left}px`);
    el.style.setProperty('--gy', `${e.clientY - r.top}px`);
    el.classList.add('is-hover');
  };

  const handleLeave = () => {
    ref.current?.classList.remove('is-hover');
  };

  return (
    <div
      ref={ref}
      className={`laser-grid ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="laser-seam-glow" aria-hidden="true" />
      {children}
    </div>
  );
}

/**
 * Individual cell/row/card with an internal cursor-following radial spotlight
 * and optional smooth 3D perspective tilt.
 * Updates CSS variables & inline transform directly on the DOM node so React
 * never overwrites `.reveal.visible` classes or triggers per-pixel re-renders!
 */
export function SpotSurface({
  as: Tag = 'div',
  children,
  className = '',
  tilt = 0,
  motionEnabled = true,
  style = {},
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;

    el.style.setProperty('--sx', `${px}px`);
    el.style.setProperty('--sy', `${py}px`);
    el.classList.add('is-spot');

    if (motionEnabled && tilt) {
      const nx = px / r.width;
      const ny = py / r.height;
      const rx = (0.5 - ny) * tilt;
      const ry = (nx - 0.5) * tilt;
      el.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
        2
      )}deg) scale3d(1.012, 1.012, 1)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-spot');
    if (tilt) {
      el.style.transform = '';
    }
  };

  return (
    <Tag
      ref={ref}
      className={`spot-surface ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      {...rest}
    >
      <div className="spot-layer" aria-hidden="true" />
      <div className="spot-content">{children}</div>
    </Tag>
  );
}
