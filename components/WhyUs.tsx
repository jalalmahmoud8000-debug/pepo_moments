
import React from 'react';

const benefits = [
  {
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 21.48l-.342-.161A11.957 11.957 0 0112 2.944a11.957 11.957 0 018.618 3.04A12.02 12.02 0 0112 21.48z" /></svg>,
    title: 'جودة معتمدة',
    desc: 'نستخدم فقط أفخم أنواع المخمل، الأخشاب المستدامة، والمعادن الفاخرة.'
  },
  {
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'توصيل في الموعد',
    desc: 'نضمن وصول الطلب قبل 48 ساعة من موعد مناسبتك لراحة بالك.'
  },
  {
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    title: 'تسعير واضح',
    desc: 'لا توجد رسوم خفية. السعر الذي تراه هو السعر النهائي للخدمة.'
  },
  {
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    title: 'دعم الخبراء',
    desc: 'مستشارون متخصصون لمساعدتك في اختيار النمط الأنسب لرؤيتك.'
  }
];

const WhyUs: React.FC = () => {
  return (
    <section className="py-24 bg-white text-right">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="serif text-4xl text-gray-900">لماذا يختار العرسان "بيبو"؟</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-16 h-16 mx-auto bg-ivory rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h4 className="serif text-xl text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-sm text-gray-500 font-light leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
