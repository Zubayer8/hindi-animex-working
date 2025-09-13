/**
 * Global type declarations for Hindi AnimeX
 */

// AdSense type declaration
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

// Anime recommendation type
interface AnimeRecommendation {
  title: string;
  description: string;
  imageUrl: string;
  rating: number;
  genres: string[];
  episodes?: number;
  year?: number;
  link?: string;
}

// Message type for chat interface
interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: number;
}

// Blog post type
interface BlogPost {
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
  author: string;
  authorAvatar: string;
  tags: string[];
  relatedPosts: string[];
}

export {};