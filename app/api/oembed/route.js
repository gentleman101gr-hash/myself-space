import { NextResponse } from 'next/server';
import { getPost, getProfile, getSiteUrl } from '../../../lib/content';

// oEmbed endpoint: /api/oembed?url=https://site/posts/<slug>
export function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url') || '';
  const match = url.match(/\/posts\/([\w-]+)/);
  if (!match) {
    return NextResponse.json({ error: 'url must point to a post' }, { status: 400 });
  }
  try {
    const post = getPost(match[1]);
    const profile = getProfile();
    const siteUrl = getSiteUrl();
    return NextResponse.json({
      version: '1.0',
      type: 'rich',
      title: post.title,
      author_name: profile.name,
      provider_name: 'myself',
      provider_url: siteUrl,
      html: `<iframe src="${siteUrl}/embed/${post.slug}" width="100%" height="320" style="border:0;max-width:640px;border-radius:12px;" loading="lazy" title="myself post"></iframe>`,
      width: 640,
      height: 320,
    });
  } catch {
    return NextResponse.json({ error: 'post not found' }, { status: 404 });
  }
}
