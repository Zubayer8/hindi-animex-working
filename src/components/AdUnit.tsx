'use client';

import { useEffect, useRef } from 'react';

interface AdUnitProps {
  adSlot: string;
  adFormat?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  style?: React.CSSProperties;
  className?: string;
}

export default function AdUnit({ adSlot, adFormat = 'auto', style, className }: AdUnitProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if window and document are defined (client-side)
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    // Check if AdSense is loaded
    if (window.adsbygoogle === undefined) {
      // Create AdSense script if it doesn't exist
      const script = document.createElement('script');
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.adClient = 'ca-pub-XXXXXXXXXXXXXXXX'; // Replace with your AdSense Publisher ID
      document.head.appendChild(script);
    }

    // Initialize ads when the script is loaded
    try {
      const adsbygoogle = window.adsbygoogle || [];
      adsbygoogle.push({});
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  return (
    <div className={className || 'ad-container'} style={style}>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          textAlign: 'center',
          ...style,
        }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // Replace with your AdSense Publisher ID
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
        ref={adRef}
      />
      <div className="text-xs text-white/30 text-center mt-1">Advertisement</div>
    </div>
  );
}

// Add this to global.d.ts
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}