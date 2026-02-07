
import React from 'react';
import { ArrowLeft, Zap, ShieldCheck, Globe, Award, Sparkles } from 'lucide-react';
import { PRODUCTS, BLOG_POSTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 pt-28 pb-40 md:pt-48 md:pb-64">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-2/3 h-full bg-amber-500/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-2/3 h-full bg-blue-600/5 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute inset-0 opacity-10 arabesque-pattern"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-amber-500/10 text-amber-500 rounded-full mb-12 border border-amber-500/20 backdrop-blur-md">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-black tracking-[0.2em] uppercase">نخبة التكنولوجيا في الشرق الأوسط</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black text-white mb-12 tracking-tight leading-[1.05]">
            نعرّف <span className="text-transparent bg-clip-text gold-gradient">الفخامة</span> <br className="hidden md:block" /> في عالمك الرقمي.
          </h1>
          
          <p className="max-w-3xl text-xl md:text-2xl text-slate-400 mb-20 leading-relaxed font-medium">
            اكتشف تجربة تسوق تقنية تليق بك. مراجعات احترافية، مهارة في الاختيار، وأفضل صفقات الأفلييت المعتمدة عالمياً.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8">
            <Link to="/category/Smartphones" className="px-14 py-6 gold-gradient text-white rounded-[2rem] font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-amber-900/40 flex items-center justify-center group">
              ابدأ جولتك التقنية
              <ArrowLeft className="mr-3 w-6 h-6 group-hover:translate-x-[-8px] transition-transform" />
            </Link>
            <Link to="/blog" className="px-14 py-6 bg-white/5 text-white border border-white/10 rounded-[2rem] font-black text-xl hover:bg-white/10 transition-all backdrop-blur-md flex items-center justify-center">
              مراجعات الخبراء
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges - Arabic Style */}
      <section className="max-w-7xl mx-auto px-4 -mt-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-12 bg-white rounded-[4rem] shadow-2xl shadow-amber-900/10 border border-amber-100">
          {[
            { icon: <Award className="w-8 h-8" />, title: "جودة مضمونة", desc: "اختيارات النخبة", color: "bg-amber-50 text-amber-600" },
            { icon: <ShieldCheck className="w-8 h-8" />, title: "موثوقية تامة", desc: "شركاء عالميون", color: "bg-slate-50 text-slate-600" },
            { icon: <Globe className="w-8 h-8" />, title: "تغطية شاملة", desc: "نبض التكنولوجيا العربي", color: "bg-blue-50 text-blue-600" },
            { icon: <Zap className="w-8 h-8" />, title: "تحديثات فورية", desc: "أسعار محدثة آلياً", color: "bg-orange-50 text-orange-600" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-6 group hover:translate-y-[-4px] transition-all">
              <div className={`p-5 rounded-[1.5rem] ${item.color} shadow-sm group-hover:shadow-md transition-all`}>{item.icon}</div>
              <div>
                <h4 className="font-black text-slate-900 text-xl">{item.title}</h4>
                <p className="text-xs text-gray-400 font-bold uppercase mt-1 tracking-widest">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-5">
            <h2 className="text-sm font-black text-amber-600 uppercase tracking-[0.3em] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-amber-500"></span> إصدارات مميزة
            </h2>
            <h3 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">اخترنا لك الأفضل <br /> من عالم التكنولوجيا.</h3>
          </div>
          <Link to="/category/Smartphones" className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black flex items-center hover:bg-amber-600 transition-all shadow-xl shadow-slate-200">
            مشاهدة المتجر الكامل <ArrowLeft className="mr-3 w-5 h-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Royal Promo Banner */}
      <section className="max-w-7xl mx-auto px-4">
         <div className="bg-royal rounded-[4rem] p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-16 border border-amber-900/20 shadow-2xl">
            <div className="relative z-10 max-w-2xl">
               <div className="flex items-center gap-2 text-amber-500 mb-6 font-black text-sm uppercase tracking-widest">
                  <Award className="w-5 h-5" /> برنامج النخبة
               </div>
               <h3 className="text-white text-5xl md:text-6xl font-black mb-8 leading-tight">انضم إلى قائمة كبار الشخصيات التقنية.</h3>
               <p className="text-slate-400 text-xl mb-12 font-medium leading-relaxed">احصل على عروض حصرية، أكواد خصم خاصة، ودعوات لحضور فعاليات التقنية الكبرى عبر نشرتنا الملكية.</p>
               <button className="gold-gradient text-white px-12 py-6 rounded-[2rem] font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-amber-900/50">اشترك الآن مجاناً</button>
            </div>
            <div className="relative z-10 grid grid-cols-1 gap-6">
               <div className="p-8 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 text-center">
                  <span className="block text-4xl font-black text-amber-500 mb-1 tracking-tighter">50K+</span>
                  <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">متابع نشط</span>
               </div>
               <div className="p-8 bg-amber-500 rounded-[2.5rem] text-center shadow-2xl shadow-amber-900/40">
                  <span className="block text-4xl font-black text-white mb-1 tracking-tighter">100%</span>
                  <span className="text-[10px] uppercase font-black text-white/80 tracking-widest">محتوى موثوق</span>
               </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-5 arabesque-pattern pointer-events-none"></div>
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-amber-500/20 blur-[100px] rounded-full"></div>
         </div>
      </section>
    </div>
  );
};

export default Home;
