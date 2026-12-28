'use client';
import { useState } from 'react';
import { company } from '@/lib/site';

const links = [['/#equipment', 'Equipment'], ['/#finder', 'Find a system'], ['/#projects', 'Projects'], ['/#company', 'Company'], ['/blog', 'Blog']];

export function Logo() {
  return (
    <svg width="34" height="40" viewBox="0 0 34 40" aria-hidden="true">
      <path d="M17 14 8 38M17 14l9 24M12.5 26h9M10 33h14" fill="none" stroke="#d9342b" strokeWidth="3" strokeLinecap="round" />
      <path className="ping" d="M10 15a9 9 0 0 1 0-12M24 15a9 9 0 0 0 0-12" fill="none" stroke="#f58a1f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="17" cy="9" r="3.5" fill="currentColor" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar"><div className="wrap">
        <span>{company.address}</span>
        <span className="topbar-contact">
          <a href={`tel:${company.phones[0].tel}`}><strong>{company.phones[0].label}</strong></a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </span>
      </div></div>
      <header className="header"><div className="wrap">
        <a className="brand" href="/"><Logo />Saint Wireless</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main" onClick={() => setOpen(false)}>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="btn navy" href="/#quote">Get a quote</a>
        </nav>
      </div></header>
    </>
  );
}
