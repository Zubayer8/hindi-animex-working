import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy - Hindi AnimeX',
  description: 'Privacy Policy for Hindi AnimeX - Your AI-powered anime recommendation platform',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-300 to-dark-500">
      <Navigation />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-dark-200/50 backdrop-blur-sm rounded-lg border border-white/10 p-8">
          <h1 className="text-3xl font-bold text-gradient mb-6">Privacy Policy</h1>
          
          <div className="space-y-6 text-white/80">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Introduction</h2>
            <p>
              Hindi AnimeX ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
            <p>
              Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access the site.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Information We Collect</h2>
            <p>
              We collect information that you provide directly to us when you:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Register for an account</li>
              <li>Use our AI chat feature for anime recommendations</li>
              <li>Fill out a form or submit a contact request</li>
              <li>Participate in community discussions</li>
              <li>Subscribe to our newsletter</li>
            </ul>
            
            <p className="mt-4">
              The types of information we may collect include:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Personal identifiers (name, email address)</li>
              <li>User preferences and interests related to anime</li>
              <li>Chat history with our AI recommendation system</li>
              <li>Usage data and analytics</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">How We Use Your Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>Process and fulfill your requests for anime recommendations</li>
              <li>Personalize your experience and deliver content relevant to your interests</li>
              <li>Communicate with you about updates, security alerts, and support</li>
              <li>Monitor and analyze trends, usage, and activities in connection with our services</li>
              <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Google AI API</h2>
            <p>
              Our service uses Google's Generative AI API to provide anime recommendations. When you use our chat feature, your queries are processed by Google's AI systems in accordance with their privacy policy. We do not share your personal information with Google beyond what is necessary to provide the recommendation service.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>The right to access personal information we hold about you</li>
              <li>The right to request correction or deletion of your personal information</li>
              <li>The right to restrict or object to our processing of your personal information</li>
              <li>The right to data portability</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
            
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <a href="mailto:privacy@hindianime.com" className="text-primary-400 hover:text-primary-300 ml-1">privacy@hindianime.com</a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}