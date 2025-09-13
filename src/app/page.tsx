'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-400 via-dark-300 to-dark-500">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            {mounted && (
              <div className="absolute inset-0 bg-[url('/images/anime-pattern.svg')] bg-repeat opacity-10"></div>
            )}
          </div>
        </div>
        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-secondary-500/20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-accent-500/20 blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 w-full py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mr-2"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-500 via-secondary-500 to-primary-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl font-bold text-gradient"
            >
              Hindi AnimeX
            </motion.h1>
          </div>
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <ul className="flex space-x-6">
              <li><Link href="/blog" className="text-white/80 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </motion.nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 pt-20 pb-24 flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="block glitch" data-text="Discover Your Next">
              Discover Your Next
            </span>
            <span className="block text-gradient mt-2">
              Anime Adventure
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Our AI-powered recommendation engine understands your taste and suggests anime that you'll love. No database, just pure intelligence.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="/chat"
              className="cyberpunk-border bg-shine inline-block py-4 px-8 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start Exploring
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20"
        >
          <div className="bg-dark-200/50 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-primary-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">AI-Powered</h3>
            <p className="text-white/70">Our recommendations are powered by Google's advanced AI, understanding the nuances of your anime preferences.</p>
          </div>

          <div className="bg-dark-200/50 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-secondary-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-secondary-500/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">No Database</h3>
            <p className="text-white/70">We don't rely on static databases. Our system generates fresh, personalized recommendations every time.</p>
          </div>

          <div className="bg-dark-200/50 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-accent-500/50 transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Conversational</h3>
            <p className="text-white/70">Chat naturally with our AI about your anime preferences and get personalized recommendations instantly.</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">&copy; {new Date().getFullYear()} Hindi AnimeX. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-white/60 hover:text-white text-sm">Privacy Policy</Link>
            <Link href="/terms" className="text-white/60 hover:text-white text-sm">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}