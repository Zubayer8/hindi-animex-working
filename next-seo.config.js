/**
 * Next SEO Configuration
 * This file contains the default SEO configuration for the Hindi AnimeX website
 */

export default {
  titleTemplate: '%s | Hindi AnimeX',
  defaultTitle: 'Hindi AnimeX - Your Ultimate Anime Recommendation Platform',
  description: 'Discover the best anime recommendations in Hindi with our AI-powered platform. Get personalized suggestions based on your preferences and explore new series.',
  canonical: 'https://hindi-anime-x.vercel.app',
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    url: 'https://hindi-anime-x.vercel.app',
    siteName: 'Hindi AnimeX',
    title: 'Hindi AnimeX - Your Ultimate Anime Recommendation Platform',
    description: 'Discover the best anime recommendations in Hindi with our AI-powered platform. Get personalized suggestions based on your preferences and explore new series.',
    images: [
      {
        url: 'https://hindi-anime-x.vercel.app/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hindi AnimeX',
      },
    ],
  },
  twitter: {
    handle: '@hindianimeX',
    site: '@hindianimeX',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1',
    },
    {
      name: 'theme-color',
      content: '#6d28d9',
    },
    {
      name: 'application-name',
      content: 'Hindi AnimeX',
    },
    {
      name: 'apple-mobile-web-app-capable',
      content: 'yes',
    },
    {
      name: 'apple-mobile-web-app-status-bar-style',
      content: 'default',
    },
    {
      name: 'apple-mobile-web-app-title',
      content: 'Hindi AnimeX',
    },
    {
      name: 'format-detection',
      content: 'telephone=no',
    },
    {
      name: 'mobile-web-app-capable',
      content: 'yes',
    },
  ],
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/icons/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: '/manifest.json',
    },
  ],
};