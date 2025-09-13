'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AdUnit from '@/components/AdUnit';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Blog - Hindi AnimeX',
  description: 'Latest anime news, reviews, and recommendations in Hindi and English',
};

// Sample blog posts data (in a real app, this would come from a CMS or API)
const blogPosts = [
  {
    id: 'top-anime-2023',
    title: 'Top 10 Anime of 2023 You Must Watch',
    excerpt: 'From action-packed shonen to heartwarming slice-of-life, here are our picks for the best anime that came out in 2023.',
    category: 'Lists',
    date: 'December 15, 2023',
    readTime: '8 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Rahul Sharma'
  },
  {
    id: 'demon-slayer-s3-review',
    title: 'Demon Slayer Season 3: Swordsmith Village Arc Review',
    excerpt: 'The Swordsmith Village Arc brings stunning animation and emotional depth to the Demon Slayer franchise.',
    category: 'Reviews',
    date: 'November 28, 2023',
    readTime: '6 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Priya Patel'
  },
  {
    id: 'anime-beginners-guide',
    title: 'A Beginner\'s Guide to Anime: Where to Start',
    excerpt: 'New to anime? Don\'t worry! This comprehensive guide will help you find the perfect series to begin your anime journey.',
    category: 'Guides',
    date: 'October 10, 2023',
    readTime: '10 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Vikram Singh'
  },
  {
    id: 'studio-ghibli-films',
    title: 'The Magic of Studio Ghibli: Films That Defined a Generation',
    excerpt: 'Exploring the artistic brilliance and cultural impact of Hayao Miyazaki and Studio Ghibli\'s masterpieces.',
    category: 'Features',
    date: 'September 5, 2023',
    readTime: '12 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Ananya Desai'
  },
  {
    id: 'upcoming-anime-2024',
    title: 'Most Anticipated Anime of 2024',
    excerpt: 'From long-awaited sequels to exciting new adaptations, here\'s what anime fans can look forward to in 2024.',
    category: 'News',
    date: 'December 20, 2023',
    readTime: '7 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Arjun Kapoor'
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
      <Navigation />

      {/* Hero Section */}
      <div className="relative bg-dark-400 border-b border-white/10">
        <div className="absolute inset-0 bg-[url('/images/anime-pattern.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Anime Blog</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Discover the latest news, reviews, and recommendations from the world of anime
            </p>
          </div>
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['All', 'News', 'Reviews', 'Lists', 'Guides', 'Features'].map((category) => (
              <button 
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium ${category === 'All' ? 'bg-primary-500 text-white' : 'bg-dark-200/50 text-white/70 hover:bg-dark-100/50 hover:text-white'} transition-colors`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Posts */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link 
              href={`/blog/${post.id}`} 
              key={post.id}
              className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden hover:border-primary-500/50 transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 w-full bg-dark-300">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-500 to-transparent z-10"></div>
                <Image 
                  src={post.imageUrl} 
                  alt={post.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="opacity-80"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-primary-500/80 text-white text-xs px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-bold text-white mb-2 line-clamp-2">{post.title}</h2>
                <p className="text-white/70 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between text-sm text-white/60">
                  <span>{post.author}</span>
                  <div className="flex items-center space-x-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Newsletter Subscription */}
        <div className="mt-16 bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gradient mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-white/80 mb-6">
              Stay updated with the latest anime news, reviews, and recommendations delivered directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 bg-dark-100/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                required
              />
              <button 
                type="submit" 
                className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        {/* Ad Space */}
        <div className="mt-16">
          <AdUnit 
            adSlot="1234567890" 
            adFormat="horizontal" 
            className="bg-dark-300/50 border border-white/10 rounded-lg p-4 text-center h-32 flex items-center justify-center"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}