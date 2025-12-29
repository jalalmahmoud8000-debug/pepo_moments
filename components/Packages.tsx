
import React from 'react';
import { Package } from '../types';

interface PackagesProps {
  onSelectPackage: (name: string) => void;
}

const packages: Package[] = [
  {
    id: 'basic',
    name: 'جوهر البساطة',
    price: '2,450 ج.م',
    description: 'مثالية للاجتماعات العائلية الضيقة حيث تسود الأناقة البسيطة.',
    features: [
      'صينية مخملية مصنوعة يدوياً',
      'حامل خواتم مزدوج',
      'تنسيق زهور حريرية ناعم',
      'حفر الأسماء حسب الطلب',
      'توصيل قياسي داخل القاهرة'
    ]
  },
  {
    id: 'signature',
    name: 'هالة التوقيع',
    price: '4,750 ج.م',
    description: 'تجربتنا الأكثر طلباً للحظة مميزة لا تُنسى.',
    isPopular: true,
    features: [
      'صينية ذهب شامبين فاخرة',
      'جناح خواتم ومجوهرات ثلاثي',
      'حديقة زهور طبيعية موسمية',
      'طقم شموع متناسق',
      'بطاقة خط يد مخصصة',
      'تنسيق الأولوية'
    ]
  },
  {
    id: 'luxe',
    name: 'الفخامة الملكية',
    price: '8,900 ج.م',
    description: 'التنسيق الأقصى لخطوبة ملكية تفوق التوقعات.',
    features: [
      'صينية رخام وذهب مخصصة',
      'عرض طقم مجوهرات كامل',
      'سحابة زهور ضخمة من المصمم',
      'مجموعة عطور وديكور فاخرة',
      'هدية تذكارية مخصصة',
      'دعم التنسيق في الموقع'
    ]
  }
];

const Packages: React.FC<PackagesProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-24 bg-white text-right">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-bold">المجموعات</span>
          <h2 className="serif text-4xl md:text-5xl text-gray-900 mt-4">اختر تجربتك</h2>
          <p className="text-gray-500 mt-4 font-light">اختر الباقة التي تحاكي رؤيتك. كل تفصيلة يتم التعامل معها بعناية فائقة.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`relative flex flex-col p-8 rounded-3xl transition-all duration-500 hover:shadow-xl ${
                pkg.isPopular 
                ? 'bg-champagne border-2 border-gold scale-105 z-10' 
                : 'bg-ivory border border-gray-100'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-white text-[10px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full">
                  الأكثر شيوعاً
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="serif text-2xl text-gray-900 mb-2">{pkg.name}</h3>
                <div className="flex items-baseline space-x-2 space-x-reverse">
                  <span className="text-3xl font-light text-gray-900">{pkg.price}</span>
                  <span className="text-gray-400 text-sm italic">يبدأ من</span>
                </div>
                <p className="text-gray-500 text-sm mt-4 font-light leading-relaxed">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <svg className="w-5 h-5 text-gold shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onSelectPackage(pkg.name)}
                className={`w-full py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${
                  pkg.isPopular 
                  ? 'bg-gold text-white hover:bg-gold/90' 
                  : 'border border-gold text-gold hover:bg-gold hover:text-white'
                }`}
              >
                اختيار {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
