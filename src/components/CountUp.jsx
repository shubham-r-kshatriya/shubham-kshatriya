import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ end, decimals = 0, duration = 1100, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [inView, setInView] = useState(false);
  const currentRef = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const from = currentRef.current;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = from + (end - from) * eased;
      currentRef.current = next;
      setVal(next);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        currentRef.current = end;
        setVal(end);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, inView, duration]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
