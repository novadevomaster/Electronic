
import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Cpu, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-amber-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-10">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="p-2 bg-slate-900 rounded-2xl group-hover:bg-amber-500 transition-colors shadow-lg shadow-slate-200">
                  <Cpu className="w-8 h-8 text-amber-400 group-hover:text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-900 font-black text-2xl tracking-tight leading-none">إلكترونيك</span>
                  <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-1">Electronic Hub</span>
                </div>
              </Link>
              
              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-8">
                <Link to="/" className="text-slate-600 hover:text-amber-600 font-bold transition-colors">الرئيسية</Link>
                <Link to="/category/Smartphones" className="text-slate-600 hover:text-amber-600 font-bold transition-colors">هواتف</Link>
                <Link to="/category/Laptops" className="text-slate-600 hover:text-amber-600 font-bold transition-colors">لابتوبات</Link>
                <Link to="/blog" className="text-slate-600 hover:text-amber-600 font-bold transition-colors">المدونة</Link>
                <Link to="/contact" className="text-slate-600 hover:text-amber-600 font-bold transition-colors">اتصل بنا</Link>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-3 bg-slate-50 text-slate-500 hover:text-amber-600 rounded-2xl transition-all"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <Link 
                to="/admin" 
                className="p-3 bg-slate-50 text-slate-500 hover:text-amber-600 rounded-2xl transition-all flex items-center gap-2 group"
              >
                <Shield className="w-5 h-5" />
                <span className="text-[10px] font-black hidden xl:inline-block">الإدارة</span>
              </Link>
              
              <button className="hidden sm:flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[1.5rem] hover:bg-amber-500 transition-all shadow-xl shadow-slate-200 font-black text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>عروض ملكية</span>
              </button>

              <div className="lg:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-900">
                  {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-amber-100 p-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
             <div className="max-w-3xl mx-auto relative">
                <input 
                  type="text" 
                  placeholder="عن ماذا تبحث اليوم في إلكترونيك؟" 
                  className="w-full p-5 pr-14 bg-stone-50 border-none rounded-[1.5rem] focus:ring-2 focus:ring-amber-500 outline-none font-bold text-lg"
                  autoFocus
                />
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-amber-500 w-6 h-6" />
             </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[150px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <Link to="/" className="flex items-center gap-3">
                <div className="p-3 bg-amber-500 rounded-2xl shadow-lg shadow-amber-900/40">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <span className="text-white font-black text-3xl">إلكترونيك</span>
              </Link>
              <p className="text-slate-400 leading-relaxed text-lg font-medium">
                نجمع لك بين أصالة الضيافة العربية وأحدث ابتكارات التكنولوجيا العالمية. مراجعاتنا أمانة، وخياراتنا رفاهية.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-black mb-10 text-amber-500 border-r-4 border-amber-500 pr-4">روابط سريعة</h3>
              <ul className="space-y-4 text-slate-400 font-bold">
                <li><Link to="/" className="hover:text-amber-500 transition-colors">الرئيسية</Link></li>
                <li><Link to="/blog" className="hover:text-amber-500 transition-colors">المدونة التقنية</Link></li>
                <li><Link to="/contact" className="hover:text-amber-500 transition-colors">تواصل معنا</Link></li>
                <li><Link to="/admin" className="text-amber-500/80 hover:text-amber-400 transition-colors">لوحة الإدارة</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-black mb-10 text-amber-500 border-r-4 border-amber-500 pr-4">الأقسام</h3>
              <ul className="space-y-4 text-slate-400 font-bold">
                <li><Link to="/category/Smartphones" className="hover:text-amber-500 transition-colors">الهواتف الذكية</Link></li>
                <li><Link to="/category/Laptops" className="hover:text-amber-500 transition-colors">أجهزة اللابتوب</Link></li>
                <li><Link to="/category/Audio" className="hover:text-amber-500 transition-colors">صوتيات فاخرة</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-black mb-10 text-amber-500 border-r-4 border-amber-500 pr-4">النشرة الراقية</h3>
              <form className="flex flex-col gap-4">
                <input 
                  type="email" 
                  placeholder="بريدك الإلكتروني" 
                  className="bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 w-full focus:ring-2 focus:ring-amber-500 outline-none text-sm font-bold text-white"
                />
                <button type="button" className="gold-gradient text-white py-4 rounded-2xl transition-all font-black shadow-xl shadow-amber-900/40">انضم للنخبة</button>
              </form>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-900 text-center text-slate-500 font-bold text-sm">
            <p>&copy; {new Date().getFullYear()} إلكترونيك. جميع الحقوق محفوظة لرواد التكنولوجيا العرب.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
