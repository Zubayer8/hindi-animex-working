'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AdUnit from '@/components/AdUnit';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Sample blog posts data (in a real app, this would come from a CMS or API)
const blogPosts = {
  'top-anime-2023': {
    title: 'Top 10 Anime of 2023 You Must Watch',
    content: `
      <p>The anime industry continues to flourish with incredible content year after year. 2023 was no exception, delivering groundbreaking series and films that captivated audiences worldwide. From action-packed shonen to heartwarming slice-of-life, here are our picks for the best anime that came out in 2023.</p>
      
      <h2>1. Chainsaw Man</h2>
      <p>MAPPA studio's adaptation of Tatsuki Fujimoto's dark fantasy manga was perhaps the most anticipated anime of the year, and it delivered spectacularly. Following the story of Denji, a young man who merges with his devil pet to become the titular Chainsaw Man, this series combines grotesque horror with genuine emotional depth and stunning animation.</p>
      
      <h2>2. Jujutsu Kaisen Season 2</h2>
      <p>The return of Yuji Itadori and the sorcerers of Jujutsu High did not disappoint. Season 2 adapted the critically acclaimed Shibuya Incident arc, raising the stakes with intense battles, shocking revelations, and some of the most fluid animation sequences ever produced.</p>
      
      <h2>3. Frieren: Beyond Journey's End</h2>
      <p>This thoughtful fantasy series follows the elven mage Frieren after her party has defeated the Demon King. With her near-immortal lifespan, she watches her human companions age and pass away, prompting her to reflect on the meaning of mortality, friendship, and the passage of time. Its contemplative pace and gorgeous art direction make it a standout series.</p>
      
      <h2>4. Oshi no Ko</h2>
      <p>A dark take on the Japanese entertainment industry, Oshi no Ko follows a doctor who is reincarnated as the child of his favorite idol after she is murdered. The series offers a biting critique of celebrity culture while delivering a compelling mystery and psychological drama.</p>
      
      <h2>5. Vinland Saga Season 2</h2>
      <p>The second season of this historical epic shifts focus from revenge to redemption as Thorfinn struggles to find meaning in a life without violence. With its nuanced character development and thoughtful exploration of themes like slavery, peace, and personal growth, Vinland Saga continues to be one of the most mature anime productions.</p>
      
      <h2>6. Attack on Titan: The Final Season Part 3</h2>
      <p>The beginning of the end for this generation-defining series brought viewers to the edge of their seats. As Eren Yeager's controversial plan unfolds, former friends become enemies in a morally complex conclusion that challenges viewers to question their own allegiances.</p>
      
      <h2>7. Bocchi the Rock!</h2>
      <p>This charming series about an anxious girl forming a rock band became a surprise hit thanks to its creative visual direction, relatable protagonist, and genuine understanding of social anxiety. Its blend of comedy and emotional growth resonated with viewers worldwide.</p>
      
      <h2>8. Zom 100: Bucket List of the Dead</h2>
      <p>A refreshing take on the zombie apocalypse genre, Zom 100 follows a burned-out office worker who sees the zombie outbreak as an opportunity to finally live life to the fullest. Its vibrant animation and positive message make it stand out in a crowded genre.</p>
      
      <h2>9. The Apothecary Diaries</h2>
      <p>Set in an ancient Chinese-inspired imperial court, this mystery series follows Maomao, a palace pharmacist with a sharp mind who solves cases through her knowledge of medicine and poisons. Its unique setting, strong female lead, and intricate mysteries make it one of the year's most engaging watches.</p>
      
      <h2>10. Suzume</h2>
      <p>Makoto Shinkai's latest film continues his tradition of visually stunning and emotionally resonant storytelling. Following a young girl who discovers doors that lead to another dimension where disasters originate, Suzume combines fantasy elements with themes of trauma and recovery in post-disaster Japan.</p>
      
      <p>These ten anime represent the incredible diversity and quality that the medium offered in 2023. Whether you're a longtime fan or new to anime, these series and films showcase the artistic heights and storytelling prowess that make anime such a beloved form of entertainment worldwide.</p>
    `,
    category: 'Lists',
    date: 'December 15, 2023',
    readTime: '8 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Rahul Sharma',
    authorAvatar: '/images/anime-pattern.svg',
    relatedPosts: ['demon-slayer-s3-review', 'upcoming-anime-2024', 'anime-beginners-guide']
  },
  'demon-slayer-s3-review': {
    title: 'Demon Slayer Season 3: Swordsmith Village Arc Review',
    content: `<p>The Swordsmith Village Arc brings stunning animation and emotional depth to the Demon Slayer franchise.</p>`,
    category: 'Reviews',
    date: 'November 28, 2023',
    readTime: '6 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Priya Patel',
    authorAvatar: '/images/anime-pattern.svg',
    relatedPosts: ['top-anime-2023', 'upcoming-anime-2024']
  },
  'anime-beginners-guide': {
    title: 'A Beginner\'s Guide to Anime: Where to Start',
    content: `<p>New to anime? Don\'t worry! This comprehensive guide will help you find the perfect series to begin your anime journey.</p>`,
    category: 'Guides',
    date: 'October 10, 2023',
    readTime: '10 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Vikram Singh',
    authorAvatar: '/images/anime-pattern.svg',
    relatedPosts: ['studio-ghibli-films', 'top-anime-2023']
  },
  'studio-ghibli-films': {
    title: 'The Magic of Studio Ghibli: Films That Defined a Generation',
    content: `<p>Exploring the artistic brilliance and cultural impact of Hayao Miyazaki and Studio Ghibli\'s masterpieces.</p>`,
    category: 'Features',
    date: 'September 5, 2023',
    readTime: '12 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Ananya Desai',
    authorAvatar: '/images/anime-pattern.svg',
    relatedPosts: ['anime-beginners-guide', 'top-anime-2023']
  },
  'upcoming-anime-2024': {
    title: 'Most Anticipated Anime of 2024',
    content: `<p>From long-awaited sequels to exciting new adaptations, here\'s what anime fans can look forward to in 2024.</p>`,
    category: 'News',
    date: 'December 20, 2023',
    readTime: '7 min read',
    imageUrl: '/images/anime-pattern.svg',
    author: 'Arjun Kapoor',
    authorAvatar: '/images/anime-pattern.svg',
    relatedPosts: ['top-anime-2023', 'demon-slayer-s3-review']
  },
};

// Generate metadata for each blog post
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];
  
  if (!post) {
    return {
      title: 'Post Not Found - Hindi AnimeX',
      description: 'The requested blog post could not be found.',
    };
  }
  
  return {
    title: `${post.title} - Hindi AnimeX Blog`,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ''),
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];
  
  if (!post) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
      <Navigation />

      {/* Hero Section */}
      <div className="relative bg-dark-400 border-b border-white/10">
        <div className="absolute inset-0 bg-[url('/images/anime-pattern.svg')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
          <Link 
            href="/blog" 
            className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-6 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back to Blog
          </Link>
          
          <div className="text-center">
            <span className="bg-primary-500/80 text-white text-xs px-3 py-1.5 rounded-full">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">{post.title}</h1>
            
            <div className="flex items-center justify-center space-x-4 text-sm text-white/70">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-primary-500 mr-2 overflow-hidden">
                  <Image 
                    src={post.authorAvatar} 
                    alt={post.author}
                    width={32}
                    height={32}
                  />
                </div>
                <span>{post.author}</span>
              </div>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <div className="relative h-64 w-full mb-8 rounded-lg overflow-hidden">
            <Image 
              src={post.imageUrl} 
              alt={post.title}
              fill
              style={{ objectFit: 'cover' }}
              className="opacity-80"
            />
          </div>
          
          <div className="prose prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
          
          {/* In-content Ad */}
          <div className="my-8">
            <AdUnit 
              adSlot="3456789012" 
              adFormat="rectangle" 
              className="bg-dark-300/30 border border-white/10 rounded-lg p-4 text-center"
            />
          </div>
          
          {/* Tags */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {['Anime', '2023', 'Top 10', 'Recommendations'].map((tag) => (
                <span 
                  key={tag}
                  className="bg-dark-300/70 text-white/70 text-xs px-3 py-1.5 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Author Bio */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 rounded-full bg-primary-500 overflow-hidden flex-shrink-0">
                <Image 
                  src={post.authorAvatar} 
                  alt={post.author}
                  width={64}
                  height={64}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{post.author}</h3>
                <p className="text-white/70 mt-1">
                  Anime enthusiast and critic with over 5 years of experience covering the anime industry. 
                  Specializes in shonen and slice-of-life genres.
                </p>
                <div className="flex space-x-3 mt-3">
                  <a href="#" className="text-primary-400 hover:text-primary-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </a>
                  <a href="#" className="text-primary-400 hover:text-primary-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Posts */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gradient mb-6">Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {post.relatedPosts.map((slug) => {
              const relatedPost = blogPosts[slug];
              return (
                <Link 
                  href={`/blog/${slug}`} 
                  key={slug}
                  className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden hover:border-primary-500/50 transition-all duration-300"
                >
                  <div className="relative h-40 w-full bg-dark-300">
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-500 to-transparent z-10"></div>
                    <Image 
                      src={relatedPost.imageUrl} 
                      alt={relatedPost.title}
                      fill
                      style={{ objectFit: 'cover' }}
                      className="opacity-80"
                    />
                    <div className="absolute top-3 left-3 z-20">
                      <span className="bg-primary-500/80 text-white text-xs px-2 py-1 rounded-full">
                        {relatedPost.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white line-clamp-2">{relatedPost.title}</h3>
                    <div className="flex items-center justify-between mt-3 text-xs text-white/60">
                      <span>{relatedPost.author}</span>
                      <span>{relatedPost.date}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        
        {/* Comment Section */}
        <div className="mt-12 bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Comments</h2>
          
          <div className="space-y-6">
            {/* Sample comments */}
            <div className="border-b border-white/10 pb-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary-500 overflow-hidden flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-medium">Amit Kumar</h4>
                    <span className="text-white/50 text-sm">2 days ago</span>
                  </div>
                  <p className="text-white/80 mt-2">
                    Great list! I would also add "Oshi no Ko" to this list. The animation and story were incredible.
                  </p>
                  <div className="flex items-center space-x-4 mt-3">
                    <button className="text-white/50 text-sm hover:text-primary-400 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      Like (12)
                    </button>
                    <button className="text-white/50 text-sm hover:text-primary-400">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-b border-white/10 pb-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary-500 overflow-hidden flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-medium">Neha Singh</h4>
                    <span className="text-white/50 text-sm">5 days ago</span>
                  </div>
                  <p className="text-white/80 mt-2">
                    I've watched 7 out of these 10 anime and completely agree with your rankings. Chainsaw Man was definitely the standout of the year!
                  </p>
                  <div className="flex items-center space-x-4 mt-3">
                    <button className="text-white/50 text-sm hover:text-primary-400 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      Like (8)
                    </button>
                    <button className="text-white/50 text-sm hover:text-primary-400">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Comment Form */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4">Leave a Comment</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-white/80 mb-2 text-sm">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-dark-100/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white/80 mb-2 text-sm">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-dark-100/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="comment" className="block text-white/80 mb-2 text-sm">Comment</label>
                <textarea
                  id="comment"
                  rows={4}
                  className="w-full bg-dark-100/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg px-6 py-2 font-medium hover:opacity-90 transition-opacity"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>
        
        {/* Ad Space */}
        <div className="mt-12">
          <AdUnit 
            adSlot="2345678901" 
            adFormat="horizontal" 
            className="bg-dark-300/50 border border-white/10 rounded-lg p-4 text-center h-32 flex items-center justify-center"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}