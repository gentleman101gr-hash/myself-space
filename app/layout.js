import './globals.css';
import { getProfile } from '../lib/content';

export function generateMetadata() {
  const profile = getProfile();
  return {
    title: `${profile.name} — myself`,
    description: profile.tagline,
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
