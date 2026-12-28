'use client';
import { useEffect, useRef, useState } from 'react';
import { stats } from '@/lib/site';

function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const from = value > 1000 ? value - 60 : 0;
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1300);
        setN(Math.round(from + (value - from) * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    watch.observe(ref.current!);
    return () => { watch.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <div className="stat-n" ref={ref}><span aria-hidden="true">{n}{suffix}</span><span className="sr">{value}{suffix}</span></div>;
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Track record"><div className="wrap">
      {stats.map((s) => <div key={s.text}><Count value={s.value} suffix={s.suffix} /><p>{s.text}</p></div>)}
    </div></section>
  );
}
