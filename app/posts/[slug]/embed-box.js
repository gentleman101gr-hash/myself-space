'use client';

import { useState } from 'react';

export default function EmbedBox({ siteUrl, slug }) {
  const [copied, setCopied] = useState(false);
  const snippet = `<iframe src="${siteUrl}/embed/${slug}" width="100%" height="320" style="border:0;max-width:640px;border-radius:12px;" loading="lazy" title="myself post"></iframe>`;

  return (
    <div className="embed-box">
      <strong>Embed this post</strong>
      <p className="muted" style={{ fontSize: '0.85rem' }}>
        Paste this anywhere that accepts HTML — blogs, newsletters, websites.
      </p>
      <textarea readOnly rows={4} value={snippet} onFocus={(e) => e.target.select()} />
      <button
        className="copy"
        onClick={async () => {
          await navigator.clipboard.writeText(snippet);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? 'Copied!' : 'Copy embed code'}
      </button>
    </div>
  );
}
