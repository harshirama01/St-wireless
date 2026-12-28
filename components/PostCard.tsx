import Image from 'next/image';
import Link from 'next/link';
import { showDate, type Post } from '@/lib/posts';

export default function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={`post-card ${lead ? 'lead-post' : ''}`}>
      <div className="post-pic" style={{ background: post.tint }}>
        <Image src={post.cover} alt="" fill priority={lead} sizes={lead ? '(max-width: 900px) 100vw, 700px' : '(max-width: 700px) 100vw, 400px'} />
      </div>
      <div className="post-text">
        <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.summary}</p>
        <p className="post-meta"><time dateTime={post.date}>{showDate(post.date)}</time>, {post.minutes} min read</p>
      </div>
    </article>
  );
}
