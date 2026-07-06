# myself

**Your personal space, blog, and center of truth.** A self-hosted link-in-bio
page + blog where *you* own the content. Post here first, then embed or link
your posts into social media, newsletters, or any website.

No accounts, no central service, no moderation needed — everyone runs their
own copy. Your instance is 100% yours: your domain, your files, your data.

## One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fgentleman101gr-hash%2Fmyself-space&project-name=myself&repository-name=myself)

This clones the repo to your own GitHub account and deploys it to your own
Vercel account, free. Then edit the two files below in your copy and every
push redeploys automatically.

## Make it yours

- **`content/profile.json`** — your name, handle, tagline, bio, and links (the "linktree" part).
- **`posts/*.md`** — your posts. Plain markdown with frontmatter:

  ```markdown
  ---
  title: My first post
  date: 2026-07-06
  summary: One-line description.
  ---

  Your **markdown** content here.
  ```

- Optionally set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel to
  your production URL (e.g. `https://you.vercel.app` or your custom domain) so
  embed snippets use the right address.

## Embedding your posts anywhere

Every post page has an **Embed** button that copies an iframe snippet pointing
at `/embed/<slug>` — a minimal card that can be iframed into blogs,
newsletters, Notion, or any site that accepts HTML. There is also an oEmbed
endpoint at `/api/oembed?url=<post-url>`.

For social networks that don't allow iframes (X, Instagram, …), share the post
*link* — the post lives on your site either way. That's the point:
**publish on your own site, syndicate elsewhere.**

## Run locally

```bash
npm install
npm run dev
```

## Self-host anywhere else

It's a standard Next.js app — `npm run build && npm start` works on any Node
host, Docker, Netlify, Cloudflare, a Raspberry Pi, anywhere.

## License

MIT — do whatever you want with it.
