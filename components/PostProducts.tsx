'use client';
import Image from 'next/image';
import { products } from '@/lib/site';
import { AddButton } from './Equipment';

export default function PostProducts({ ids }: { ids: string[] }) {
  const list = products.filter((p) => ids.includes(p.id));
  if (!list.length) return null;
  return (
    <aside className="post-products" aria-labelledby="pp-title">
      <h2 id="pp-title">Need a price?</h2>
      <p>Add the equipment from this article to your enquiry, then send it on WhatsApp.</p>
      <ul>{list.map((p) => (
        <li key={p.id}><span className="thumb" style={{ background: p.tint }}><Image src={p.image} alt="" fill sizes="96px" /></span><strong>{p.name}</strong><AddButton name={p.name} /></li>
      ))}</ul>
    </aside>
  );
}
