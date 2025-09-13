import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-white/60 text-sm">&copy; {new Date().getFullYear()} Hindi AnimeX. All rights reserved.</p>
        </div>
        <div className="flex space-x-6">
          <Link href="/privacy" className="text-white/60 hover:text-white text-sm transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-white/60 hover:text-white text-sm transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}