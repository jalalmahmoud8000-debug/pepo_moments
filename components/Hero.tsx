
import React from 'react';

interface HeroProps {
  onOrderClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOrderClick }) => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=2070" 
          alt="صينية خطوبة أنيقة"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-right">
        <div className="max-w-3xl mr-0 ml-auto">
          <span className="inline-block text-white/90 text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in">تأسس من أجل الحب</span>
          <h1 className="serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
            لحظات تبدأ <br />
            <span className="italic">للأبد</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-xl leading-relaxed">
            صواني خطوبة منسقة بعناية وباقات متكاملة مصممة لأهم محطة في رحلتكما معاً. نعتني بالتفاصيل لتستمتعا باللحظة.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 sm:space-x-reverse items-center justify-start">
            <button 
              onClick={onOrderClick}
              className="px-10 py-4 btn-gold rounded-full text-sm font-bold tracking-wide"
            >
              اطلب باقتك الآن
            </button>
            <a 
              href="#packages"
              className="text-white text-sm font-medium tracking-wide border-b border-white/50 pb-1 hover:border-white transition-all"
            >
              اكتشف المجموعات
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
