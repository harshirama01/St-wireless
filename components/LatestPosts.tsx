import Link from 'next/link';
import { posts } from '@/lib/posts';
import PostCard from './PostCard';
import Reveal from './Reveal';

export default function LatestPosts() {
  return (
    <section id="blog" className="section wrap">
      <Reveal className="head"><h2>Good to know before you buy</h2></Reveal>
      <div className="post-grid">{posts().slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
      <p className="all-posts"><Link className="btn navy" href="/blog">Read all guides</Link></p>
    </section>
  );
}
