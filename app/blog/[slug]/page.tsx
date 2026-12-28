import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EnquiryProvider } from '@/components/Enquiry';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PostCard from '@/components/PostCard';
import PostProducts from '@/components/PostProducts';
import { posts, showDate } from '@/lib/posts';
import { siteUrl } from '@/lib/url';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Saint Wireless`, description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.summary, images: [post.cover], type: 'article', publishedTime: post.date },
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const all = posts();
  const post = all.find((p) => p.slug === slug);
  if (!post) notFound();
  const data = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.summary, datePublished: post.date,
    image: new URL(post.cover, siteUrl).href, mainEntityOfPage: `${siteUrl}/blog/${slug}`,
    author: { '@type': 'Organization', name: 'Saint Wireless Limited' }, publisher: { '@type': 'Organization', name: 'Saint Wireless Limited' },
  };
  return (
    <EnquiryProvider>
      <Header />
      <main>
        <article>
          <header className="article-head"><div className="wrap">
            <div>
              <Link href="/blog" className="back">All guides</Link>
              <h1>{post.title}</h1>
              <p className="lead">{post.summary}</p>
              <p className="post-meta"><time dateTime={post.date}>{showDate(post.date)}</time>, {post.minutes} min read</p>
            </div>
            <div className="article-pic" style={{ background: post.tint }}><Image src={post.cover} alt={post.alt} fill priority sizes="(max-width: 900px) 100vw, 600px" /></div>
          </div></header>
          <div className="wrap article-in">
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <PostProducts ids={post.products} />
          </div>
        </article>
        <section className="more"><div className="wrap">
          <h2>Read next</h2>
          <div className="post-grid">{all.filter((p) => p.slug !== slug).slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div></section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </EnquiryProvider>
  );
}
