
import React, { useState } from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, User, Clock, ArrowLeft, Search, TrendingUp, Mail, Tag, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const categories = ['الكل', 'مراجعات', 'أدلة الشراء', 'أخبار عاجلة', 'نصائح تقنية'];

  const filteredPosts = activeCategory === 'الكل'
    ? BLOG_POSTS
    : BLOG_POSTS.filter(post => post.category === activeCategory);

  return (
    <div className="bg-[#fdfaf6] min-h-screen pb-20">
      {/* Hero Header - Royal Style */}
      <section className="bg-royal py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 arabesque-pattern pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500 mb-8">
            <TrendingUp className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">نبض التكنولوجيا العربي</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            مجلة <span className="text-transparent bg-clip-text gold-gradient">إلكترونيك</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            مساحتك الخاصة لاستكشاف أسرار التقنية، مراجعات الخبراء، وأدلة الشراء التي تضع مصلحتك أولاً.
          </p>
        </div>
      </section>

      {/* Categories Bar */}
      <div className="sticky top-24 z-40 bg-white/80 backdrop-blur-md border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between gap-8 overflow-x-auto no-scrollbar">
          <div className="flex gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-black text-xs transition-all whitespace-nowrap ${activeCategory === cat
                    ? 'bg-royal text-white shadow-xl shadow-slate-900/20'
                    : 'bg-stone-100 text-slate-500 hover:bg-stone-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative hidden md:block w-72">
            <input type="text" placeholder="ابحث في المقالات..." className="w-full p-3 pr-10 bg-stone-50 border border-stone-100 rounded-xl outline-none focus:ring-2 focus:ring-amber-500 font-bold text-xs" />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Articles Grid (Col 8) */}
          <div className="lg:col-span-8 space-y-16">
            {filteredPosts.map((post, idx) => (
              <article key={post.id} className="group flex flex-col md:flex-row gap-10 bg-white p-6 rounded-[3rem] border border-amber-100/50 hover:shadow-2xl hover:shadow-amber-900/5 transition-all duration-700">
                <div className="md:w-2/5 aspect-[4/3] overflow-hidden rounded-[2.5rem] relative shrink-0">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={post.title} />
                  <div className="absolute top-4 right-4 gold-gradient text-white text-[9px] font-black px-4 py-1.5 rounded-full shadow-lg">
                    {post.category}
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black mb-4 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-amber-500" /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-amber-500" /> {post.readTime}</span>
                  </div>

                  <Link to={`/blog/${post.id}`}>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 group-hover:text-amber-600 transition-colors leading-tight">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-slate-500 font-medium mb-8 line-clamp-2 leading-relaxed text-lg">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-stone-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-royal rounded-xl flex items-center justify-center text-amber-500 font-black text-sm shadow-lg shadow-slate-900/20">
                        {post.author[0]}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{post.author}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="p-3 bg-stone-50 text-slate-900 rounded-xl hover:bg-royal hover:text-white transition-all">
                      <ChevronLeft className="w-6 h-6" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar (Col 4) */}
          <aside className="lg:col-span-4 space-y-12">

            {/* Newsletter Card */}
            <div className="bg-royal rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-amber-900/20">
              <div className="absolute inset-0 opacity-5 arabesque-pattern pointer-events-none"></div>
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-amber-900/40">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-4">النشرة الراقية</h3>
                <p className="text-slate-400 text-sm mb-8 font-medium">انضم لأكثر من 50,000 مهتم بالتقنية واحصل على مراجعات حصرية.</p>
                <div className="space-y-4">
                  <input type="email" placeholder="بريدك الإلكتروني" className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500 text-white font-bold" />
                  <button className="w-full py-4 gold-gradient text-white rounded-2xl font-black shadow-lg">انضم الآن</button>
                </div>
              </div>
            </div>

            {/* Trending Posts */}
            <div className="bg-white rounded-[3rem] p-8 border border-amber-100 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 border-r-4 border-amber-500 pr-4">الأكثر قراءة</h3>
              <div className="space-y-8">
                {BLOG_POSTS.slice(0, 3).map((post, i) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <span className="text-4xl font-black text-stone-100 group-hover:text-amber-500/20 transition-colors leading-none">{i + 1}</span>
                    <div>
                      <h4 className="font-black text-slate-900 text-sm mb-1 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug">{post.title}</h4>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{post.category}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-[3rem] p-8 border border-amber-100 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-8 border-r-4 border-amber-500 pr-4">كلمات مفتاحية</h3>
              <div className="flex flex-wrap gap-2">
                {['أندرويد', 'آيفون', 'ذكاء اصطناعي', 'ألعاب', 'برمجيات', 'تسريبات', 'كاميرات'].map(tag => (
                  <button key={tag} className="px-4 py-2 bg-stone-50 border border-stone-100 rounded-xl text-xs font-bold text-slate-500 hover:border-amber-500 hover:text-amber-600 transition-all">
                    # {tag}
                  </button>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
};

export default Blog;
