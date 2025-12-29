
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loveStory, setLoveStory] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    if (!loveStory.trim()) return;
    
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `أنا أبحث عن توصية لباقة خطوبة من علامة Pepo Moments التجارية. لدينا 3 باقات: 
        1. جوهر البساطة (بسيطة، دافئة).
        2. هالة التوقيع (زهور طبيعية، جناح مجوهرات، الأكثر طلباً).
        3. الفخامة الملكية (صينية رخام وذهب، ديكور ضخم، دعم تنسيق).
        بناءً على قصة الحب هذه، اقترح أي باقة تناسبهما أكثر واشرح السبب بإيجاز بأسلوب رومانسي وفاخر وباللغة العربية الفصحى: "${loveStory}"`,
        config: {
          temperature: 0.8,
          systemInstruction: "أنت مستشار رومانسي خبير في Pepo Moments، وهي علامة تجارية فاخرة لتنسيق الخطوبات. تتحدث بلباقة ورقي ودفء."
        }
      });
      setSuggestion(response.text);
    } catch (error) {
      console.error(error);
      setSuggestion("عذراً، يبدو أن مستشارنا مشغول حالياً. يرجى المحاولة مرة أخرى أو حجز مكالمة معنا مباشرة!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white border-y border-gray-50 text-right">
      <div className="container mx-auto px-6">
        <div className="bg-ivory rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-6">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-bold">الابتكار يلتقي بالقلب</span>
            <h2 className="serif text-4xl text-gray-900">لست متأكداً أي باقة تناسبك؟</h2>
            <p className="text-gray-500 font-light leading-relaxed">
              أخبر مستشار "بيبو" قليلاً عن قصة حبكما أو رؤيتكما لهذا اليوم، ودعنا نقترح التنسيق المثالي لكما.
            </p>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center space-x-3 space-x-reverse text-gold text-sm font-bold tracking-wide uppercase hover:-translate-x-2 transition-transform"
            >
              <span>{isOpen ? 'إغلاق المستشار' : 'تحدث مع المستشار'}</span>
              <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </div>

          <div className={`lg:w-1/2 w-full transition-all duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="bg-white p-8 rounded-3xl shadow-xl space-y-4">
              <textarea 
                className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 text-sm focus:ring-2 focus:ring-gold/20 outline-none h-32 resize-none"
                placeholder="مثال: التقينا في باريس، نحب الأشياء البسيطة والطبيعية ولكن نريد لخطوبتنا أن تبدو وكأنها في حديقة ملكية..."
                value={loveStory}
                onChange={(e) => setLoveStory(e.target.value)}
              ></textarea>
              <button 
                onClick={getAdvice}
                disabled={loading}
                className="w-full py-4 bg-gray-900 text-white rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-gray-800 disabled:opacity-50 transition-all"
              >
                {loading ? 'جاري استشارة النجوم...' : 'احصل على التوصية'}
              </button>

              {suggestion && (
                <div className="mt-6 p-6 bg-champagne/30 rounded-2xl border border-gold/10">
                  <p className="text-gray-700 text-sm italic font-light leading-relaxed whitespace-pre-wrap">
                    {suggestion}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAdvisor;
