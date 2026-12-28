'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { asset } from '@/lib/site';
import Reveal from './Reveal';

export default function Company() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-7%', '7%']);
  return (
    <section id="company" className="company" ref={ref}><div className="wrap company-in">
      <Reveal>
        <h2>Started by engineers, still led by one</h2>
        <p>A team of electronics engineers founded Saint Wireless to bring dependable radio communication to Nigerian industry. Our Managing Director is a qualified electronics engineer, and specialist contract staff join as each project requires.</p>
        <p>Our office is on Warehouse Road in Apapa, close to the port and the vessels we serve.</p>
        <a className="btn white" href="#quote">Talk to an engineer</a>
      </Reveal>
      {/* Swap these two files in /public/img for real team or installation photos when you have them. */}
      <div className="company-pics">
        <div className="tall"><motion.div className="fill-box over" style={{ y }}><Image src={asset('/img/mast-up.jpg')} alt="Looking up a red and white communication mast" fill sizes="(max-width: 900px) 50vw, 300px" /></motion.div></div>
        <div className="short"><Image src={asset('/img/ship-bridge.jpg')} alt="Radar and antennas on a ship’s bridge" fill sizes="(max-width: 900px) 50vw, 300px" /></div>
      </div>
    </div></section>
  );
}
