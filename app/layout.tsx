import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const siteUrl = 'https://rhythm.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Rhythm — Gerenciador de Rotinas e Hábitos',
  description:
    'Transforme suas rotinas e hábitos em um sistema de evolução contínua. Construa consistência, meça seu progresso e alcance suas metas com o Rhythm.',
  keywords: [
    'hábitos',
    'rotinas',
    'produtividade',
    'metas',
    'consistência',
    'gerenciador de hábitos',
    'app de hábitos',
    'foco',
    'disciplina',
  ],
  authors: [{ name: 'Rhythm' }],
  creator: 'Rhythm',
  publisher: 'Rhythm',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Rhythm',
    title: 'Rhythm — Gerenciador de Rotinas e Hábitos',
    description:
      'Transforme suas rotinas e hábitos em um sistema de evolução contínua. Construa consistência, meça seu progresso e alcance suas metas.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Rhythm — Gerenciador de Rotinas e Hábitos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rhythm — Gerenciador de Rotinas e Hábitos',
    description:
      'Transforme suas rotinas e hábitos em um sistema de evolução contínua.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'productivity',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Rhythm',
              applicationCategory: 'ProductivityApplication',
              operatingSystem: 'Web, iOS, Android',
              description:
                'Gerenciador de rotinas e hábitos com IA, gamificação e relatórios de evolução.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'BRL',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '40231',
              },
            }),
          }}
        />
      </head>
      <body>{children}        <ChatwootLoader />
      </body>
    </html>
  );
}
