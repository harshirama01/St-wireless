'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/site';
import { AddButton } from './Equipment';
import Reveal from './Reveal';

const FRAMES = 24;
const src = (i: number) => asset(`/spin/${String(i).padStart(2, '0')}.webp`);
const wrapFrame = (f: number) => ((Math.round(f) % FRAMES) + FRAMES) % FRAMES;
const views = [
  { frame: 0, title: 'Screen and keypad', text: 'Check the channel and change it at a glance.' },
  { frame: 4, title: 'Push-to-talk on the side', text: 'Press and speak. No dialling and no waiting.' },
  { frame: 12, title: 'Belt clip on the back', text: 'Hands stay free on patrol, on deck or up a ladder.' },
];

export default function Spin() {
  const box = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const pos = useRef(0);
  const anim = useRef(0);
  const drag = useRef<{ x: number; from: number } | null>(null);

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = (f: number) => { pos.current = f; setFrame(wrapFrame(f)); };
  const turnTo = (target: number, ms = 700) => {
    cancelAnimationFrame(anim.current);
    if (still()) return show(target);
    const from = pos.current;
    let diff = target - from;
    if (ms < 1500) diff = ((diff + FRAMES / 2) % FRAMES + FRAMES) % FRAMES - FRAMES / 2;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      show(from + diff * (1 - (1 - k) ** 3));
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const el = box.current!;
    let done = false;
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      watch.disconnect();
      Promise.all(Array.from({ length: FRAMES }, (_, i) => { const im = new window.Image(); im.src = src(i); return im.decode().catch(() => {}); }))
        .then(() => { setReady(true); if (!drag.current) turnTo(FRAMES, 2600); });
    }, { rootMargin: '0px 0px -25%' });
    watch.observe(el);
    return () => { watch.disconnect(); cancelAnimationFrame(anim.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="spin"><div className="wrap spin-in">
      <div ref={box} className="spin-stage"
        onPointerDown={(e) => { cancelAnimationFrame(anim.current); drag.current = { x: e.clientX, from: pos.current }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current) show(drag.current.from + (e.clientX - drag.current.x) / 14); }}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
        <img src={src(ready ? frame : 0)} alt="Handheld two-way radio" width={460} height={966} draggable={false} />
        <span className="hint" aria-hidden="true">
          <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 1 7l5 5M20 2l5 5-5 5M1 7h24" /></svg>
          Drag to turn
        </span>
      </div>
      <Reveal className="spin-text">
        <h2>Turn it round before you buy</h2>
        <p>Drag the radio, or choose a side to look at.</p>
        <div className="views">
          {views.map((v) => (
            <button key={v.title} onClick={() => turnTo(v.frame)} aria-pressed={frame === v.frame}><strong>{v.title}</strong><span>{v.text}</span></button>
          ))}
        </div>
        <AddButton name="Handheld radios" />
      </Reveal>
    </div></section>
  );
}
