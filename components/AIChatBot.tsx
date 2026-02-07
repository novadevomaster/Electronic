
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, Globe, Award } from 'lucide-react';
import { chatWithGemini } from '../lib/gemini';

const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string, sources?: any[] }[]>([
    { role: 'bot', text: 'أهلاً بك في مجلس إلكترونيك الذكي. أنا مساعدك التقني الخاص، كيف يمكنني خدمتك اليوم؟' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const result = await chatWithGemini(userMsg);
      setMessages(prev => [...prev, { role: 'bot', text: result.text || 'عذراً، حدث خطأ في معالجة طلبك.', sources: result.sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'عذراً، واجهت مشكلة في الاتصال بالذكاء الاصطناعي.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 left-10 z-[100] font-sans">
      {isOpen ? (
        <div className="bg-white w-[420px] h-[650px] rounded-[3.5rem] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.3)] border border-amber-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-12 duration-500">
          {/* Header */}
          <div className="p-8 bg-royal text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 arabesque-pattern pointer-events-none"></div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 gold-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-amber-900/40">
                <Bot className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-black text-base tracking-tight">مساعد إلكترونيك</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] text-amber-500 font-black uppercase tracking-widest">خبير تقني (Gemini 3)</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2.5 hover:bg-white/10 rounded-2xl transition-all relative z-10">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-grow p-8 overflow-y-auto space-y-8 bg-stone-50/30">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'} animate-in fade-in duration-700`}>
                <div className={`max-w-[88%] p-5 rounded-[1.8rem] font-bold text-sm leading-relaxed shadow-sm ${m.role === 'user'
                    ? 'bg-royal text-white rounded-tr-none'
                    : 'bg-white text-slate-800 rounded-tl-none border border-amber-50/50'
                  }`}>
                  {m.text}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-amber-50 space-y-2">
                      <p className="text-[9px] uppercase font-black text-amber-600 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" /> مراجع موثقة:
                      </p>
                      {m.sources.map((s: any, idx: number) => (
                        s.web && <a key={idx} href={s.web.uri} target="_blank" className="block text-[10px] text-blue-500 hover:text-amber-600 truncate transition-colors">{s.web.title || s.web.uri}</a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-white p-5 rounded-[1.5rem] border border-amber-50 flex gap-2 shadow-sm">
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce"></div>
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-8 bg-white border-t border-amber-50">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="كيف يمكنني مساعدتك في عالم التقنية؟"
                className="w-full p-5 pr-14 bg-stone-50 border-none rounded-[1.5rem] focus:ring-2 focus:ring-amber-500 outline-none font-bold text-sm"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 gold-gradient text-white rounded-2xl hover:scale-105 transition-all disabled:opacity-50 shadow-lg shadow-amber-900/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 gold-gradient text-white rounded-[2rem] shadow-[0_20px_50px_rgba(212,175,55,0.4)] flex items-center justify-center hover:scale-110 hover:-rotate-6 transition-all group relative"
        >
          <Sparkles className="w-10 h-10 group-hover:animate-pulse" />
          <div className="absolute -top-3 -right-3 bg-slate-900 text-white text-[9px] font-black px-3 py-1.5 rounded-full border-2 border-white shadow-xl">AI COUNCIL</div>
        </button>
      )}
    </div>
  );
};

export default AIChatBot;
