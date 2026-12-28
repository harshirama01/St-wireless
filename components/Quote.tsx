'use client';
import { useState } from 'react';
import { company, whatsapp } from '@/lib/site';
import { listItems, useEnquiry } from './Enquiry';

const needs = ['Supply only', 'Supply and installation', 'Repair or maintenance', 'Site survey', 'Mast or antenna'];

export default function Quote() {
  const { items, setQty, clear } = useEnquiry();
  const [need, setNeed] = useState(needs[1]);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const entries = Object.entries(items);
  const message = [
    'Hello Saint Wireless, please send me a quote.',
    name.trim() && `Name: ${name.trim()}`,
    `Service: ${need}`,
    entries.length > 0 && `Equipment:\n${listItems(items)}`,
    details.trim() && `Details: ${details.trim()}`,
  ].filter(Boolean).join('\n');

  return (
    <section id="quote" className="quote"><div className="wrap quote-in">
      <div>
        <h2>Tell us what you need to connect</h2>
        <p className="lead">Your answers open as a WhatsApp message to our Apapa office, ready to send.</p>
        <div className="phones">{company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</div>
        <p>{company.address}<br /><a href={`mailto:${company.email}`}>{company.email}</a></p>
      </div>
      <form className="form" onSubmit={(e) => { e.preventDefault(); window.open(whatsapp(message), '_blank', 'noopener'); }}>
        <fieldset>
          <legend>How can we help?</legend>
          <div className="chips small">{needs.map((n) => <button type="button" key={n} aria-pressed={n === need} onClick={() => setNeed(n)}>{n}</button>)}</div>
        </fieldset>
        <div>
          <div className="form-title"><strong>Your equipment</strong>{entries.length > 0 && <button type="button" className="link" onClick={clear}>Clear list</button>}</div>
          {entries.length === 0 ? <p className="empty">Nothing added yet. <a href="#equipment">Choose equipment</a>, or describe it below.</p> : (
            <ul className="lines">{entries.map(([n, q]) => (
              <li key={n}><span>{n}</span><div className="qty" role="group" aria-label={`Quantity of ${n}`}>
                <button type="button" onClick={() => setQty(n, q - 1)} aria-label={q === 1 ? `Remove ${n}` : `One fewer ${n}`}>−</button><output>{q}</output>
                <button type="button" onClick={() => setQty(n, q + 1)} aria-label={`One more ${n}`}>+</button></div></li>))}</ul>
          )}
        </div>
        <label htmlFor="q-name">Name or company<input id="q-name" autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label htmlFor="q-details">Details<textarea id="q-details" rows={3} placeholder="Location or vessel, and when you need it" value={details} onChange={(e) => setDetails(e.target.value)} /></label>
        <a className="btn orange big" href={whatsapp(message)} target="_blank" rel="noopener">Open in WhatsApp</a>
        <a className="alt" href={`mailto:${company.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(message)}`}>Send by email instead</a>
      </form>
    </div></section>
  );
}
