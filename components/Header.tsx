
import React, { useEffect, useState } from 'react';

interface HeaderProps {
  onOrderClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOrderClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col items-start">
          <span className="serif text-2xl font-semibold tracking-wider text-gray-900 leading-none">PEPO</span>
          <span className="text-[10px] tracking-[0.2em] text-gold uppercase -mt-0.5">Moments</span>
        </div>

        <nav className="hidden md:flex space-x-8 space-x-reverse text-sm font-medium text-gray-600">
          <a href="#about" className="hover:text-gold transition-colors">من نحن</a>
          <a href="#packages" className="hover:text-gold transition-colors">الباقات</a>
          <a href="#custom" className="hover:text-gold transition-colors">التخصيص</a>
        </nav>

        <button 
          onClick={onOrderClick}
          className="text-xs md:text-sm font-semibold tracking-wide border-b-2 border-gold pb-1 hover:text-gold transition-all"
        >
          اطلب باقتك الآن
        </button>
      </div>
    </header>
  );
};

export default Header;
