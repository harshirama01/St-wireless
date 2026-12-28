'use client';
import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { products, situations } from '@/lib/site';
import { useEnquiry } from './Enquiry';
import Reveal from './Reveal';

export default function Finder() {
  const [id, setId] = useState(situations[0].id);
  const { items, add } = useEnquiry();
  const now = situations.find((s) => s.id === id)!;
  const gear = products.filter((p) => now.items.includes(p.id));
  const names = [...gear.map((g) => g.name), ...(now.extra ? [now.extra] : [])];
  const added = names.every((n) => items[n]);
  return (
    <section id="finder" className="section wrap">
      <Reveal className="head"><h2>Where do you need to stay in contact?</h2></Reveal>
      <div className="chips" role="group" aria-label="Choose your situation">
        {situations.map((s) => <button key={s.id} aria-pressed={s.id === id} onClick={() => setId(s.id)}>{s.label}</button>)}
      </div>
      <div className="finder">
        <div className="finder-pic">
          <AnimatePresence initial={false}>
            <motion.div key={now.id} className="fill-box" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <Image src={now.image} alt={now.alt} fill sizes="(max-width: 900px) 100vw, 680px" style={{ objectPosition: now.id === 'team' ? '68% 50%' : '50% 40%' }} />
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.div key={now.id} className="finder-text" initial={{ x: 24 }} animate={{ x: 0 }} transition={{ duration: 0.35 }}>
          <p className="lead">{now.text}</p>
          <ul>
            {gear.map((g) => <li key={g.id}><span className="thumb" style={{ background: g.tint }}><Image src={g.image} alt="" fill sizes="96px" /></span>{g.name}</li>)}
            {now.extra && <li><span className="thumb"><Image src={now.image} alt="" fill sizes="96px" /></span>{now.extra}</li>}
          </ul>
          {added ? <a className="btn orange" href="#quote">Added. Get prices</a>
            : <button className="btn orange" onClick={() => add(...names)}>Add all {names.length} to enquiry</button>}
        </motion.div>
      </div>
    </section>
  );
}
