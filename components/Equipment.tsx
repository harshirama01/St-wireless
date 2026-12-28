'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { products, type Product } from '@/lib/site';
import { useEnquiry } from './Enquiry';
import Reveal from './Reveal';

export function AddButton({ name }: { name: string }) {
  const { items, setQty } = useEnquiry();
  const qty = items[name] ?? 0;
  if (!qty) return <button className="btn navy" onClick={() => setQty(name, 1)}>Add to enquiry</button>;
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${name}`}>
      <button onClick={() => setQty(name, qty - 1)} aria-label={qty === 1 ? `Remove ${name}` : `One fewer ${name}`}>−</button>
      <output aria-live="polite">{qty}</output>
      <button onClick={() => setQty(name, qty + 1)} aria-label={`One more ${name}`}>+</button>
    </div>
  );
}

export default function Equipment() {
  const [open, setOpen] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open) dialog.current?.showModal(); }, [open]);

  return (
    <section id="equipment" className="section wrap">
      <Reveal className="head">
        <h2>Pick your equipment, then ask for one price</h2>
        <p>Add what you need to your enquiry. We reply with prices, availability and installation.</p>
      </Reveal>
      <div className="cards">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.08}>
            <article className="card">
              <button className="card-pic" style={{ background: p.tint }} onClick={() => setOpen(p)} aria-label={`Look closer at ${p.name}`}>
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 100vw, 400px" />
                <span className="zoom">Look closer</span>
              </button>
              <div className="card-body">
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                <AddButton name={p.name} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <dialog ref={dialog} className="quick" aria-labelledby="quick-title" onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        {open && (
          <div className="quick-in">
            <div className="quick-pic" style={{ background: open.tint }}><Image src={open.image} alt={open.name} fill sizes="(max-width: 700px) 100vw, 560px" /></div>
            <div className="quick-body">
              <h3 id="quick-title">{open.name}</h3>
              <p>{open.detail}</p>
              <ul>{open.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <AddButton name={open.name} />
            </div>
            <button className="quick-close" onClick={() => dialog.current?.close()} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15" /></svg>
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
