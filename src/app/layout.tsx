import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Jost } from 'next/font/google';
import '../styles/tailwind.css';

// Futura alternative: Jost is a high-quality geometric sans-serif
// Very close to Futura in proportions and feel
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-futura',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Ozge',
  description:
    'Premium tours across Kazakhstan and Central Asia. Pay 10% less than market or enjoy a 100% refund. Individuals, groups, embassies & universities welcome.',
  icons: {
    icon: [{ url: '/assets/logo/logo.png', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jost.variable}`}>
      <body className="font-sans">
        {children}

        <script
          type="module"
          async
          src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fozgetouris4370back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.18"
        />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" />
      </body>
    </html>
  );
}
