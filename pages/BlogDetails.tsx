
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS, PRODUCTS } from '../constants';
import { BlogPost } from '../types';
import { Calendar, Clock, Share2, MessageSquare, Award, ShoppingBag, ArrowRight, Bookmark } from 'lucide-react';
import { slugify, generateLink } from '../lib/utils';

const BlogDetails: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    // البحث عن المقال بالمعرف أو الرابط النصي
    const found = BLOG_POSTS.find(b => b.id === postId || slugify(b.title) === postId);
    if (found) setPost(found);
    
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [postId]);

  if (!post) return (
    <div className="h-screen flex items-center justify-center bg-stone-50">
      <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const relatedProduct = PRODUCTS[0];

  return (
    <div className="bg-[#fdfaf6] min-h-screen">
      <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-stone-100">
        <div className="h-full gold-gradient transition-all duration-150" style={{ width: `${readingProgress}%` }}></div>
      </div>

      <header className="relative h-[80vh] min-h-[600px] flex items-end overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        <div className="max-w-5xl mx-auto px-6 pb-20 relative z-10 w-full">
           <div className="flex items-center gap-4 mb-8">
              <span className="px-5 py-2 gold-gradient text-white text-xs font-black rounded-full">
                {post.category}
              </span>
              <span className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                <Clock className="w-4 h-4 text-amber-500" /> {post.readTime} للقراءة
              </span>
           </div>
           <h1 className="text-4xl md:text-7xl font-black text-white mb-8 leading-[1.15] tracking-tight">
             {post.title}
           </h1>
           <div className="flex items-center gap-6 border-t border-white/10 pt-8 mt-10">
              <div className="flex items-center gap-3">
                 <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-2xl">
                    {post.author[0]}
                 </div>
                 <div className="flex flex-col">
                    <span className="text-white font-black text-lg">{post.author}</span>
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">خبير تقني معتمد</span>
                 </div>
              </div>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-3 hidden lg:block">
             <div className="sticky top-32 space-y-12">
                <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                   <div className="relative z-10">
                      <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center mb-6">
                        <ShoppingBag className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-black text-lg mb-4">هل تبحث عن الأفضل؟</h4>
                      <img src={relatedProduct.image} className="w-full rounded-2xl mb-6" alt="" />
                      <Link to={generateLink('product', relatedProduct)} className="block w-full py-4 gold-gradient text-white rounded-2xl text-center font-black text-xs shadow-xl">عرض التفاصيل</Link>
                   </div>
                </div>
             </div>
          </div>

          <article className="lg:col-span-7">
            <div className="prose prose-xl prose-slate max-w-none text-right">
              <div className="font-medium text-slate-700 leading-[1.8] text-xl whitespace-pre-wrap">
                {post.content}
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
};

export default BlogDetails;
