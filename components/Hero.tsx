'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { useReducedMotion } from 'motion/react';
import { slides } from '@/lib/site';

const SECONDS = 7;

export default function Hero() {
  const still = useReducedMotion();
  const [ref, embla] = useEmblaCarousel({ loop: true, duration: 32 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const running = playing && !still;

  useEffect(() => {
    if (!embla) return;
    const select = () => setActive(embla.selectedScrollSnap());
    const stop = () => setPlaying(false);
    embla.on('select', select).on('pointerDown', stop);
    return () => { embla.off('select', select).off('pointerDown', stop); };
  }, [embla]);

  useEffect(() => {
    if (!embla || !running) return;
    const t = setTimeout(() => embla.scrollNext(), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [embla, running, active]);

  const go = useCallback((i: number) => { setPlaying(false); embla?.scrollTo(i, !!still); }, [embla, still]);

  return (
    <section id="top" className="hero" aria-roledescription="carousel" aria-label="What we do">
      <div className="hero-view" ref={ref}>
        <div className="hero-track">
          {slides.map((s, i) => {
            const Title = i === 0 ? 'h1' : 'h2';
            return (
              <div key={s.id} className={`slide ${i === active ? 'on' : ''}`} style={{ background: s.tone }}
                role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} inert={i !== active}>
                <div className="slide-pic">
                  <Image src={s.image} alt={s.alt} fill sizes="100vw" priority={i === 0} loading={i === 0 ? undefined : 'eager'} style={{ objectPosition: s.focus }} draggable={false} />
                </div>
                <div className="wrap slide-text">
                  <Title>{s.title}</Title>
                  <p>{s.text}</p>
                  <div className="row"><a className="btn navy" href={s.href}>{s.cta}</a><a className="btn white" href="#quote">Get a quote</a></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="wrap"><div className="hero-nav">
        {slides.map((s, i) => (
          <button key={s.id} className="hero-tab" aria-current={i === active} onClick={() => go(i)}>
            {s.tab}
            <span className="bar"><i key={`${active}-${running}`} className={i === active ? (running ? 'fill run' : 'fill') : ''} style={{ animationDuration: `${SECONDS}s` }} /></span>
          </button>
        ))}
        {!still && (
          <button className="round" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slides' : 'Play slides'}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">{playing ? <path d="M4 3h3.500v12H4zM10.500 3H14v12h-3.500z" /> : <path d="M5 2.500 15 9 5 15.500z" />}</svg>
          </button>
        )}
        <button className="round" onClick={() => { setPlaying(false); embla?.scrollPrev(!!still); }} aria-label="Previous slide"><Arrow back /></button>
        <button className="round" onClick={() => { setPlaying(false); embla?.scrollNext(!!still); }} aria-label="Next slide"><Arrow /></button>
      </div></div>
    </section>
  );
}

function Arrow({ back = false }) {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}><path d="M3 10h14M11 4l6 6-6 6" /></svg>;
}
