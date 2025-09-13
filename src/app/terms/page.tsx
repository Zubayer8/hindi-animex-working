import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms of Service - Hindi AnimeX',
  description: 'Terms of Service for Hindi AnimeX - Your AI-powered anime recommendation platform',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
      <Navigation />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <h1 className="text-3xl font-bold text-gradient mb-6">Terms of Service</h1>
          
          <div className="space-y-6 text-white/80">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Hindi AnimeX ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, you may not access the Service.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Description of Service</h2>
            <p>
              Hindi AnimeX is an AI-powered anime recommendation platform that provides personalized anime suggestions, information, and community features for anime enthusiasts. Our service utilizes Google's Generative AI to provide recommendations based on user preferences and queries.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. User Accounts</h2>
            <p>
              When you create an account with us, you must provide accurate and complete information. You are responsible for safeguarding the password and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">4. User Content</h2>
            <p>
              Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, or other material ("Content"). You are responsible for the Content that you post, including its legality, reliability, and appropriateness.
            </p>
            <p className="mt-4">
              By posting Content, you grant us the right to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service. You retain any and all of your rights to any Content you submit, post, or display on or through the Service and you are responsible for protecting those rights.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">5. Prohibited Uses</h2>
            <p>
              You agree not to use the Service:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>In any way that violates any applicable national or international law or regulation</li>
              <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter", or "spam"</li>
              <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity</li>
              <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service</li>
              <li>To attempt to probe, scan, or test the vulnerability of the system or network or to breach security or authentication measures</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">6. Intellectual Property</h2>
            <p>
              The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of Hindi AnimeX and its licensors. The Service is protected by copyright, trademark, and other laws of both India and foreign countries.
            </p>
            <p className="mt-4">
              Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Hindi AnimeX.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">7. Termination</h2>
            <p>
              We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">8. Limitation of Liability</h2>
            <p>
              In no event shall Hindi AnimeX, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">9. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">10. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at:
              <a href="mailto:legal@hindianime.com" className="text-primary-400 hover:text-primary-300 ml-1">legal@hindianime.com</a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}