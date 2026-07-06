import { getAllPosts, getPost, getProfile, getSiteUrl } from '../../../lib/content';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  return { title: post.title, robots: { index: false } };
}

export default function EmbedPage({ params }) {
  const post = getPost(params.slug);
  const profile = getProfile();
  const siteUrl = getSiteUrl();
  return (
    <div className="embed-card">
      <strong>{post.title}</strong>
      <div className="muted" style={{ fontSize: '0.8rem' }}>
        {profile.name} · {post.date}
      </div>
      <div className="prose" style={{ fontSize: '0.9rem' }}
        dangerouslySetInnerHTML={{ __html: post.html }} />
      <div className="source">
        <a href={`${siteUrl}/posts/${post.slug}`} target="_blank" rel="noopener noreferrer">
          Read on {profile.name}&rsquo;s space →
        </a>
      </div>
    </div>
  );
}
