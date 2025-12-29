
import React, { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedPackage: string | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, preSelectedPackage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    package: preSelectedPackage || 'هالة التوقيع',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`شكراً لك ${formData.name}! تم إرسال طلبك للحصول على استشارة حول باقة ${formData.package}. سنتواصل معك خلال 24 ساعة.`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up text-right">
        <div className="p-8 md:p-12">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="serif text-3xl text-gray-900">احجز لحظتك</h3>
              <p className="text-gray-500 text-sm mt-2 font-light">املأ التفاصيل أدناه للحصول على استشارة خاصة.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-gray-400 mr-1">الاسم الكامل</label>
                <input 
                  type="text" 
                  required
                  placeholder="مثال: أحمد وسارة"
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-gray-400 mr-1">البريد الإلكتروني</label>
                <input 
                  type="email" 
                  required
                  placeholder="hello@moments.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all text-sm"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-gray-400 mr-1">تاريخ المناسبة</label>
                <input 
                  type="date" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all text-sm text-right"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase font-bold text-gray-400 mr-1">الباقة المطلوبة</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all text-sm"
                  value={formData.package}
                  onChange={(e) => setFormData({...formData, package: e.target.value})}
                >
                  <option>جوهر البساطة</option>
                  <option>هالة التوقيع</option>
                  <option>الفخامة الملكية</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-gray-400 mr-1">ملاحظات خاصة</label>
              <textarea 
                rows={3}
                placeholder="أخبرنا قليلاً عن رؤيتك..."
                className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all text-sm resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 btn-gold rounded-full text-sm font-bold tracking-wide uppercase shadow-lg"
            >
              تأكيد الطلب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
