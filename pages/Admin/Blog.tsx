
import React, { useState } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { BLOG_POSTS } from '../../constants';
import { FileText, Plus, MoreHorizontal, Calendar, Eye, X, Send, Save, Image as ImageIcon } from 'lucide-react';

const AdminBlog: React.FC = () => {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      
      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">المدونة والمراجعات</h1>
            <p className="text-gray-500 font-medium font-sans text-sm">أدر المحتوى المتغير، المراجعات، والأدلة التقنية.</p>
          </div>
          <button 
            onClick={() => setShowEditor(true)}
            className="px-8 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3"
          >
             <Plus className="w-6 h-6" />
             كتابة مقال جديد
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {BLOG_POSTS.map(post => (
             <div key={post.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden group">
                <div className="relative h-56 overflow-hidden">
                   <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button className="p-3 bg-white text-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                         <FileText className="w-6 h-6" />
                      </button>
                      <button className="p-3 bg-white text-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl">
                         <Eye className="w-6 h-6" />
                      </button>
                   </div>
                </div>
                <div className="p-8">
                   <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 mb-4 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-500 rounded-md">{post.category}</span>
                   </div>
                   <h3 className="text-xl font-black text-slate-900 mb-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                      {post.title}
                   </h3>
                   <div className="flex justify-between items-center pt-6 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-black text-[10px] text-slate-500">{post.author[0]}</div>
                         <span className="text-xs font-bold text-slate-500">{post.author}</span>
                      </div>
                      <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded">منشور</span>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </main>

      {/* Blog Post Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-[200] flex items-center justify-end">
           <div className="bg-white h-full w-full max-w-4xl shadow-2xl p-12 overflow-y-auto animate-in slide-in-from-left duration-300">
              <div className="flex justify-between items-center mb-12">
                 <h2 className="text-4xl font-black text-slate-900 tracking-tight">محرر المقالات الذكي</h2>
                 <button onClick={() => setShowEditor(false)} className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-red-500 transition-all"><X className="w-8 h-8" /></button>
              </div>

              <div className="space-y-10">
                 <div className="space-y-3">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">عنوان المقال أو المراجعة</label>
                    <input 
                      type="text" 
                      placeholder="أدخل عنواناً جذاباً لمحركات البحث..." 
                      className="w-full p-6 bg-gray-50 rounded-[1.5rem] border-none outline-none font-black text-2xl focus:ring-2 focus:ring-blue-600" 
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="text-xs font-black text-gray-400 uppercase tracking-widest">التصنيف</label>
                       <select className="w-full p-4 bg-gray-50 rounded-[1.5rem] border-none outline-none font-bold">
                          <option>مراجعات تقنية</option>
                          <option>أدلة شراء</option>
                          <option>أخبار عاجلة</option>
                       </select>
                    </div>
                    <div className="space-y-3">
                       <label className="text-xs font-black text-gray-400 uppercase tracking-widest">وقت القراءة المقدر</label>
                       <input type="text" placeholder="مثال: 5 دقائق" className="w-full p-4 bg-gray-50 rounded-[1.5rem] border-none outline-none font-bold" />
                    </div>
                 </div>

                 <div className="space-y-3">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">الصورة البارزة</label>
                    <div className="aspect-video bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition-all">
                       <ImageIcon className="w-12 h-12 text-gray-300 mb-4" />
                       <span className="font-black text-gray-400">اختر صورة الغلاف</span>
                    </div>
                 </div>

                 <div className="space-y-3">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">محتوى المقال (Markdown مدعوم)</label>
                    <textarea 
                      rows={15} 
                      placeholder="ابدأ بكتابة مراجعتك الاحترافية هنا..." 
                      className="w-full p-8 bg-gray-50 rounded-[2rem] border-none outline-none font-medium text-lg leading-relaxed resize-none focus:ring-2 focus:ring-blue-600"
                    ></textarea>
                 </div>

                 <div className="flex gap-6 pt-10 border-t border-gray-100">
                    <button className="flex-grow py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-blue-200 flex items-center justify-center gap-3">
                       <Send className="w-6 h-6" /> نشر المقال فوراً
                    </button>
                    <button className="px-12 py-6 bg-slate-100 text-slate-500 rounded-[2rem] font-black text-xl flex items-center gap-3">
                       <Save className="w-6 h-6" /> حفظ كمسودة
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlog;
