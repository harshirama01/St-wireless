'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projects, sectors } from '@/lib/site';
import Reveal from './Reveal';

export default function Projects() {
  const [sector, setSector] = useState<string>('All');
  const [all, setAll] = useState(false);
  const matches = projects.filter((p) => sector === 'All' || p.group === sector);
  const list = sector === 'All' && !all ? matches.slice(0, 6) : matches;
  return (
    <section id="projects" className="section wrap">
      <Reveal className="head"><h2>Work we have delivered</h2></Reveal>
      <div className="chips" role="group" aria-label="Filter projects by sector">
        {sectors.map((s) => <button key={s} aria-pressed={s === sector} onClick={() => setSector(s)}>{s}</button>)}
      </div>
      <div className="projects">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.article key={p.work} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <h3>{p.client}</h3>
              {p.sector !== 'Defence' && <p className="tag">{p.sector}</p>}
              <p>{p.work}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {list.length < matches.length && <button className="btn navy" onClick={() => setAll(true)}>Show all {matches.length} projects</button>}
      <p className="note">These are past projects from company records. They do not imply a current contract or endorsement.</p>
    </section>
  );
}
