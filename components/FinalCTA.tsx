
import React from 'react';

interface FinalCTAProps {
  onOrderClick: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onOrderClick }) => {
  return (
    <section className="py-24 bg-champagne relative overflow-hidden text-right">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 border-r-2 border-t-2 border-gold/20 translate-x-1/2 -translate-y-1/2 rounded-full"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="serif text-4xl md:text-5xl lg:text-6xl text-gray-900">لنصوغ معاً فصلكما الأول</h2>
          <p className="text-gray-600 text-lg font-light leading-relaxed italic">
            "أجمل الأشياء في الحياة ليست أشياءً، بل هي اللحظات، والذكريات، والأشخاص الذين نشاركهم إياها."
          </p>
          <button 
            onClick={onOrderClick}
            className="px-12 py-5 btn-gold rounded-full text-sm font-bold tracking-wide shadow-lg hover:shadow-gold/20"
          >
            ابدأ تجربتك الآن
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
