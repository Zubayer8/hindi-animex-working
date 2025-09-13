import Link from 'next/link';

export const metadata = {
  title: 'About Hindi AnimeX',
  description: 'Learn about Hindi AnimeX - Your AI-powered anime recommendation platform in Hindi',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
      {/* Header */}
      <header className="w-full py-6 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <Link href="/" className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-500 via-secondary-500 to-primary-500 flex items-center justify-center mr-2">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-xl font-bold text-gradient">Hindi AnimeX</h1>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/chat" className="text-white/70 hover:text-white transition-colors">
              AI Chat
            </Link>
            <Link href="/about" className="text-white hover:text-primary-400 transition-colors">
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <h1 className="text-3xl font-bold text-gradient mb-6">About Hindi AnimeX</h1>
          
          <div className="space-y-6 text-white/80">
            <p>
              Hindi AnimeX is a platform dedicated to bringing the best of anime to Hindi-speaking audiences. 
              Our mission is to make anime more accessible and enjoyable for fans across India by providing 
              personalized recommendations, translations, and a community space for anime enthusiasts.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Our Mission</h2>
            <p>
              We believe that language should never be a barrier to enjoying great content. That's why we've 
              created an AI-powered platform that helps Hindi speakers discover anime that matches their 
              preferences, with information available in both Hindi and English.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Features</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>AI-powered anime recommendations based on your preferences</li>
              <li>Detailed information about anime series and movies</li>
              <li>Community discussions and ratings</li>
              <li>Latest news and updates from the anime world</li>
              <li>Beginner guides for those new to anime</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Our Technology</h2>
            <p>
              Hindi AnimeX is built using cutting-edge technology including Next.js, TypeScript, and 
              Tailwind CSS for the frontend. Our recommendation system is powered by Google's Gemini AI, 
              which helps provide personalized suggestions based on your preferences and viewing history.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
            <p>
              Have questions, suggestions, or feedback? We'd love to hear from you! Reach out to us at 
              <a href="mailto:contact@hindianime.com" className="text-primary-400 hover:text-primary-300 ml-1">contact@hindianime.com</a>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-white/60 text-sm">&copy; {new Date().getFullYear()} Hindi AnimeX. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <Link href="/" className="text-white/60 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="text-white/60 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}