
import React from 'react';

const Personalization: React.FC = () => {
  return (
    <section id="custom" className="py-24 bg-ivory overflow-hidden text-right">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800" 
                alt="تفاصيل علب الهدايا الفاخرة"
                className="w-full aspect-square object-cover rounded-2xl shadow-sm"
              />
              <img 
                src="https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&q=80&w=800" 
                alt="بطاقة مكتوبة بخط يد أنيق"
                className="w-full aspect-square object-cover rounded-2xl shadow-md translate-y-8"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
            <div>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-bold">فريد مثلكما</span>
              <h2 className="serif text-4xl md:text-5xl text-gray-900 mt-4">تفاصيل شخصية تحكي قصتكما</h2>
            </div>
            
            <p className="text-gray-600 font-light leading-relaxed">
              نحن نؤمن بأن السحر يكمن في التفاصيل. كل باقة من Pepo Moments تقدم مجموعة من خيارات التخصيص لضمان أن تعكس الصينية رحلتكما الفريدة.
            </p>

            <div className="space-y-6">
              {[
                { title: 'حفر الأسماء والتواريخ', desc: 'حفر دقيق بالليزر على العناصر الذهبية أو الخشبية أو الأكريليك.' },
                { title: 'بطاقات رسائل التوقيع', desc: 'ملاحظات مكتوبة بخط اليد للشريك أو العائلة تعبر عن صدق المشاعر.' },
                { title: 'اختيار لوحة الألوان', desc: 'تنسيق الألوان مع ملابس الخطوبة وديكور المكان لضمان التناغم التام.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-10 h-10 rounded-full bg-champagne flex items-center justify-center shrink-0">
                    <span className="text-gold text-sm font-bold">{idx + 1}</span>
                  </div>
                  <div>
                    <h4 className="serif text-lg text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-500 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Personalization;
