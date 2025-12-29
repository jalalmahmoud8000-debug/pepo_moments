
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-16 border-t border-gray-100 text-right">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col items-start">
              <span className="serif text-3xl font-semibold tracking-wider text-gray-900 leading-none">PEPO</span>
              <span className="text-[12px] tracking-[0.2em] text-gold uppercase -mt-0.5">Moments</span>
            </div>
            <p className="text-gray-400 text-sm mt-6 max-w-xs text-center md:text-right font-light">
              نصمم تجارب خطوبة فاخرة للأزواج العصريين في جميع أنحاء العالم.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            <div>
              <h5 className="text-[10px] tracking-[0.3em] font-bold text-gray-300 uppercase mb-6">اكتشف</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#about" className="hover:text-gold transition-colors">قصتنا</a></li>
                <li><a href="#packages" className="hover:text-gold transition-colors">المجموعات</a></li>
                <li><a href="#custom" className="hover:text-gold transition-colors">التخصيص</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] tracking-[0.3em] font-bold text-gray-300 uppercase mb-6">تواصل معنا</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-gold transition-colors">إنستغرام</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">بينترست</a></li>
                <li><a href="https://wa.me/1234567890" className="hover:text-gold transition-colors">واتساب</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 tracking-[0.1em] uppercase">
          <p>© 2024 PEPO MOMENTS. جميع الحقوق محفوظة.</p>
          <div className="flex space-x-8 space-x-reverse">
            <a href="#" className="hover:text-gray-900 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-gray-900 transition-colors">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
