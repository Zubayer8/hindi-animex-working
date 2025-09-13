import Link from 'next/link';

export default function Navigation() {
  return (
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
          <Link href="/about" className="text-white/70 hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-white/70 hover:text-white transition-colors">
            Contact
          </Link>
        </nav>
        <div className="md:hidden">
          <button className="text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}