import type { Metadata } from 'next';
import { EnquiryProvider } from '@/components/Enquiry';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PostCard from '@/components/PostCard';
import { posts } from '@/lib/posts';

const title = 'Radio and marine electronics guides | Saint Wireless';
const description = 'Plain guides to choosing, fitting and looking after two-way radios, marine electronics and masts in Nigeria.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/blog' }, openGraph: { title, description, images: ['/img/hero-radios.jpg'] } };

export default function Blog() {
  const [first, ...rest] = posts();
  return (
    <EnquiryProvider>
      <Header />
      <main>
        <div className="blog-head"><div className="wrap">
          <h1>Guides from the radio room</h1>
          <p className="lead">How to choose, fit and look after communication equipment.</p>
        </div></div>
        <div className="wrap blog-list">
          {first && <PostCard post={first} lead />}
          <div className="post-grid">{rest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </main>
      <Footer />
    </EnquiryProvider>
  );
}
