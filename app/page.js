import Link from 'next/link';
import { getProfile, getAllPosts } from '../lib/content';

export default function Home() {
  const profile = getProfile();
  const posts = getAllPosts();
  return (
    <main className="container">
      <div className="center">
        <div className="avatar">{profile.name.charAt(0)}</div>
        <h1>{profile.name}</h1>
        <div className="muted">{profile.handle}</div>
        <p className="tagline">{profile.tagline}</p>
        <p className="muted" style={{ fontSize: '0.9rem' }}>{profile.bio}</p>
      </div>

      <div className="links">
        {profile.links.map((l) => (
          <a key={l.url} className="link-btn" href={l.url} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        ))}
      </div>

      <h2 className="section-title">Latest posts</h2>
      {posts.map((p) => (
        <Link key={p.slug} className="post-card" href={`/posts/${p.slug}`}>
          <h3>{p.title}</h3>
          <div className="date">{p.date}</div>
          <p>{p.summary}</p>
        </Link>
      ))}
    </main>
  );
}
