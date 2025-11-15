import { MessageCircle, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../ui/button';

export function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      {/* Chat Widget */}
      <div className="group relative">
        <Button
          size="icon"
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        <div className="absolute right-16 bottom-0 bg-white shadow-lg rounded-lg px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          <p className="text-sm">We are here!</p>
        </div>
      </div>

      {/* Messenger */}
      <Button
        size="icon"
        className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 shadow-lg"
      >
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.9 1.438 5.49 3.685 7.186V22l3.446-1.891c.92.254 1.895.391 2.869.391 5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2zm1.003 12.484l-2.558-2.73-4.991 2.73 5.488-5.823 2.621 2.73 4.928-2.73-5.488 5.823z"/>
        </svg>
      </Button>

      {/* Zalo */}
      <Button
        size="icon"
        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
      >
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.526 1.065 4.87 2.926 6.644L3.5 22l4.39-1.708c1.286.45 2.65.708 4.11.708 5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2zm3.5 11h-7v-2h7v2z"/>
        </svg>
      </Button>

      {/* Scroll to Top */}
      {showScroll && (
        <Button
          size="icon"
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-gray-600 hover:bg-gray-700 shadow-lg"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}
