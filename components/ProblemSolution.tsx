
import React from 'react';

const ProblemSolution: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-ivory">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000" 
                alt="تفاصيل إكسسوارات الخطوبة الفاخرة"
                className="w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 hidden md:block w-64 h-64 border-2 border-gold rounded-2xl -z-10"></div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-10 text-right">
            <div>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-bold">الرحلة</span>
              <h2 className="serif text-4xl md:text-5xl text-gray-900 mt-4 leading-tight">
                تجهيزات الخطوبة <br /> 
                <span className="text-gray-400">لا يجب أن تكون مرهقة</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-gray-600 leading-relaxed font-light">
              <p>
                من البحث عن الخواتم المثالية إلى تنسيق الزهور والشموع والصواني التقليدية، يمكن لقائمة "المهام" أن تطغى بسرعة على رومانسية الحدث. يجد الكثير من الأزواج أنفسهم يتنقلون بين عشرات المتاجر، مع تفاوت في الجودة وضيق في الوقت.
              </p>
              <p className="font-medium text-gray-800">
                في Pepo Moments، نؤمن أن خطوبتك يجب أن تكون مقدمة هادئة وجميلة لزواجك.
              </p>
              <p>
                نحن نقدم تجربة خطوبة كاملة، وليست مجرد صينية. باقاتنا المنسقة تجمع بين المواد الفاخرة، وتصميم الزهور الاحترافي، والتنسيق السلس لتتفرغا لما يهم حقاً: شريك حياتك.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-6 border-r-2 border-gold/20 pr-8">
              <div>
                <h4 className="serif text-3xl text-gold">500+</h4>
                <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">لحظة تم تنسيقها</p>
              </div>
              <div>
                <h4 className="serif text-3xl text-gold">15+</h4>
                <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">نمط تصميم</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
