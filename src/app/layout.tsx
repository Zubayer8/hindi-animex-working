import '../styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hindi AnimeX - AI Anime Recommender',
  description: 'Discover your next favorite anime with our AI-powered recommendation engine',
  keywords: 'anime, recommendations, AI, Hindi, anime movies, anime series',
  authors: [{ name: 'Hindi AnimeX Team' }],
  openGraph: {
    title: 'Hindi AnimeX - AI Anime Recommender',
    description: 'Discover your next favorite anime with our AI-powered recommendation engine',
    url: 'https://hindi-animex.vercel.app',
    siteName: 'Hindi AnimeX',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hindi AnimeX - AI Anime Recommender',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
          {children}
        </main>
      </body>
    </html>
  );
}