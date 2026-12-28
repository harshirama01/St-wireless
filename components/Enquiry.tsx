'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { products, whatsapp } from '@/lib/site';

type Items = Record<string, number>;
type Ctx = {
  items: Items; count: number;
  setQty: (name: string, qty: number) => void;
  add: (...names: string[]) => void;
  clear: () => void;
};
const EnquiryContext = createContext<Ctx | null>(null);
export const useEnquiry = () => useContext(EnquiryContext)!;
const KEY = 'saint-wireless-enquiry';

export const listItems = (items: Items) => Object.entries(items).map(([name, qty]) => `${qty} x ${name}`).join('\n');

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Items>({});
  const [loaded, setLoaded] = useState(false);
  const [quoteInView, setQuoteInView] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
      const clean = Object.fromEntries(Object.entries(saved).filter(([, q]) => Number.isInteger(q) && (q as number) > 0)) as Items;
      setItems(clean);
    } catch { /* storage can be blocked; the list still works for this visit */ }
    setLoaded(true);
    // The floating button stays out of the way of the slider controls and the quote form.
    const quote = new IntersectionObserver(([e]) => setQuoteInView(e.isIntersecting), { threshold: 0.15 });
    const hero = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), { threshold: 0.35 });
    const [q, h] = [document.getElementById('quote'), document.getElementById('top')];
    if (q) quote.observe(q);
    if (h) hero.observe(h); else setHeroInView(false);
    return () => { quote.disconnect(); hero.disconnect(); };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* see above */ }
  }, [items, loaded]);

  const value = useMemo<Ctx>(() => ({
    items,
    count: Object.values(items).reduce((a, b) => a + b, 0),
    setQty: (name, qty) => setItems((old) => {
      const next = { ...old };
      if (qty > 0) next[name] = Math.min(qty, 999); else delete next[name];
      return next;
    }),
    add: (...names) => setItems((old) => {
      const next = { ...old };
      names.forEach((n) => { next[n] = next[n] ?? 1; });
      return next;
    }),
    clear: () => setItems({}),
  }), [items]);

  const kinds = Object.keys(items).length;
  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <div className="dock" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {quoteInView || heroInView ? null : kinds > 0 ? (
            <motion.div key="bar" className="dock-bar" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }}>
              <div className="dock-pics" aria-hidden="true">
                {products.filter((p) => items[p.name]).slice(0, 3).map((p) => <img key={p.id} src={p.image} alt="" />)}
              </div>
              <span><strong>{kinds} {kinds === 1 ? 'item' : 'items'}</strong> on your list</span>
              <a className="btn orange" href="/#quote">Get prices</a>
            </motion.div>
          ) : (
            <motion.a key="chat" className="dock-chat" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }}
              href={whatsapp('Hello Saint Wireless, I would like to ask about your equipment.')} target="_blank" rel="noopener">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z" /></svg>
              Chat on WhatsApp
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </EnquiryContext.Provider>
  );
}
