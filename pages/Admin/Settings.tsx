
import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { Globe, Shield, Save, Link as LinkIcon, Zap, CheckCircle } from 'lucide-react';
import { LinkStructure } from '../../types';
import { getLinkStructure } from '../../lib/utils';

const AdminSettings: React.FC = () => {
   const [linkStructure, setLinkStructure] = useState<LinkStructure>('post_name');
   const [isSaved, setIsSaved] = useState(false);

   useEffect(() => {
      setLinkStructure(getLinkStructure());
   }, []);

   const handleSave = () => {
      localStorage.setItem('electronic_link_structure', linkStructure);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
      // تلميح: في تطبيق حقيقي قد نحتاج لعمل إعادة تحميل أو تحديث الحالة العالمية
   };

   return (
      <div className="flex bg-gray-50 min-h-screen">
         <AdminSidebar />

         <main className="flex-grow p-10 overflow-y-auto">
            <header className="flex justify-between items-center mb-12">
               <div>
                  <h1 className="text-3xl font-black text-slate-900 mb-2">الإعدادات المتقدمة</h1>
                  <p className="text-gray-500 font-medium font-sans text-sm">إدارة هوية الموقع، نظام الروابط SEO، وأتمتة البيانات.</p>
               </div>
               <button
                  onClick={handleSave}
                  className="px-10 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3"
               >
                  {isSaved ? <CheckCircle className="w-6 h-6" /> : <Save className="w-6 h-6" />}
                  {isSaved ? 'تم الحفظ بنجاح' : 'حفظ التغييرات'}
               </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
               <div className="lg:col-span-2 space-y-10">
                  <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                     <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-50">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><LinkIcon className="w-6 h-6" /></div>
                        <h3 className="text-xl font-black text-slate-900">هيكلة الروابط (Permalinks)</h3>
                     </div>
                     <div className="space-y-4">
                        {[
                           { id: 'post_name', label: 'روابط SEO (اسم المقال)', example: 'electronic.com/product/iphone-15', desc: 'الأفضل لمحركات البحث' },
                           { id: 'numeric', label: 'روابط رقمية', example: 'electronic.com/product/archives/123', desc: 'روابط كلاسيكية منظمة' },
                           { id: 'short', label: 'روابط ديناميكية قصيرة', example: 'electronic.com/p/123', desc: 'روابط خفيفة وسريعة' },
                        ].map((opt) => (
                           <div
                              key={opt.id}
                              onClick={() => setLinkStructure(opt.id as LinkStructure)}
                              className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex justify-between items-center ${linkStructure === opt.id ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                                 }`}
                           >
                              <div>
                                 <h4 className="font-black text-slate-900">{opt.label}</h4>
                                 <p className="text-xs font-bold text-gray-400 mt-1">{opt.desc}</p>
                                 <code className="text-[10px] bg-white px-2 py-1 rounded border border-gray-100 mt-2 inline-block text-blue-600 font-mono">{opt.example}</code>
                              </div>
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${linkStructure === opt.id ? 'border-blue-600 bg-blue-600' : 'border-gray-200'}`}>
                                 {linkStructure === opt.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                              </div>
                           </div>
                        ))}
                     </div>
                  </section>

                  {/* General Info */}
                  <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                     <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-50">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Globe className="w-6 h-6" /></div>
                        <h3 className="text-xl font-black text-slate-900">معلومات الموقع والـ SEO</h3>
                     </div>
                     <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                              <label className="text-sm font-bold text-slate-700">اسم الموقع بالعربي</label>
                              <input type="text" defaultValue="إلكترونيك" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold" />
                           </div>
                        </div>
                     </div>
                  </section>
               </div>

               <div className="space-y-10">
                  <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20">
                     <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30"><Shield className="w-6 h-6" /></div>
                        <h3 className="text-xl font-black">حالة النظام</h3>
                     </div>
                     <div className="space-y-6">
                        <div className="flex justify-between items-center font-bold">
                           <span className="text-slate-400">نظام الروابط</span>
                           <span className="text-blue-400 uppercase text-xs">{linkStructure}</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </main>
      </div>
   );
};

export default AdminSettings;
