import Link from 'next/link';
import { getAllPosts, getPost, getProfile, getSiteUrl } from '../../../lib/content';
import EmbedBox from './embed-box';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  return { title: post.title, description: post.summary };
}

export default function PostPage({ params }) {
  const post = getPost(params.slug);
  const profile = getProfile();
  const siteUrl = getSiteUrl();
  return (
    <main className="container">
      <div className="topbar">
        <Link className="brand" href="/">← {profile.name}</Link>
        <span className="muted" style={{ fontSize: '0.85rem' }}>{post.date}</span>
      </div>
      <h1>{post.title}</h1>
      <article className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      <EmbedBox siteUrl={siteUrl} slug={post.slug} />
    </main>
  );
}
