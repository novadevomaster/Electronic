
import React, { useState } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { Search, Filter, Plus, Edit2, Trash2, Eye, X, Image as ImageIcon, Link as LinkIcon, Sparkles, Loader2 } from 'lucide-react';
import { PRODUCTS } from '../../constants';
import { chatWithGemini } from '../../lib/gemini';

const AdminProducts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [productDesc, setProductDesc] = useState('');

  const generateAIContent = async () => {
    setIsAIGenerating(true);
    try {
      const result = await chatWithGemini("اكتب لي وصفاً تسويقياً احترافياً وجذاباً لمنتج تقني جديد (هاتف ذكي بلس) مع التركيز على الكلمات المفتاحية للـ SEO.");
      setProductDesc(result.text);
    } catch (e) {
      alert("خطأ في الاتصال بـ Gemini");
    } finally {
      setIsAIGenerating(false);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      
      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">إدارة المنتجات التقنية</h1>
            <p className="text-gray-500 font-medium font-sans text-sm">أضف منتجات جديدة، حدث الأسعار، أو أدر روابط الأفلييت.</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-8 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3"
          >
             <Plus className="w-6 h-6" />
             إضافة منتج جديد
          </button>
        </header>

        {/* Filters */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mb-10 flex flex-wrap gap-4 items-center justify-between">
           <div className="relative flex-grow max-w-md">
              <input 
                type="text" 
                placeholder="ابحث عن منتج بالاسم أو البراند..." 
                className="w-full p-4 pr-12 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
           </div>
           <div className="flex gap-4">
              <button className="px-6 py-4 bg-gray-50 rounded-2xl font-bold text-slate-600 flex items-center gap-2 hover:bg-gray-100 transition-all">
                 <Filter className="w-5 h-5" />
                 تصفية متقدمة
              </button>
           </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
           <table className="w-full text-right">
              <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <tr>
                  <th className="px-8 py-6">المنتج والتصنيف</th>
                  <th className="px-8 py-6">البراند</th>
                  <th className="px-8 py-6">السعر الحالي</th>
                  <th className="px-8 py-6">رابط الأفلييت</th>
                  <th className="px-8 py-6">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PRODUCTS.filter(p => p.name.includes(searchTerm)).map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-5">
                          <img src={p.image} className="w-14 h-14 rounded-2xl object-cover shadow-sm border border-gray-100" />
                          <div>
                             <p className="font-black text-slate-900 text-lg">{p.name}</p>
                             <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md uppercase">{p.category}</span>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-slate-600 font-bold">{p.brand}</td>
                    <td className="px-8 py-6">
                       <p className="font-black text-slate-900 text-lg">${p.price}</p>
                       {p.oldPrice && <span className="text-xs text-gray-400 line-through">${p.oldPrice}</span>}
                    </td>
                    <td className="px-8 py-6">
                       <a href={p.affiliateUrl} target="_blank" className="text-blue-500 hover:underline flex items-center gap-1 font-bold text-xs">
                          <LinkIcon className="w-3 h-3" /> معاينة الرابط
                       </a>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex gap-2">
                          <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                             <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                             <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-6">
                 <h3 className="text-3xl font-black text-slate-900">إضافة منتج تقني جديد</h3>
                 <button onClick={() => setShowAddModal(false)} className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-red-500 transition-all"><X className="w-6 h-6" /></button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-sm font-black text-slate-700">اسم المنتج</label>
                       <input type="text" placeholder="مثال: iPhone 15 Pro Max" className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-bold" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-sm font-black text-slate-700">السعر ($)</label>
                          <input type="number" placeholder="1199" className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-bold" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-sm font-black text-slate-700">التصنيف</label>
                          <select className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-bold appearance-none">
                             <option>Smartphones</option>
                             <option>Laptops</option>
                             <option>Audio</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-black text-slate-700">رابط الأفلييت</label>
                       <input type="url" placeholder="https://amazon.com/..." className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-bold text-blue-600" />
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-sm font-black text-slate-700">وصف مخصص للـ SEO</label>
                       <button 
                        onClick={generateAIContent}
                        disabled={isAIGenerating}
                        className="flex items-center gap-2 text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
                       >
                          {isAIGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          توليد بـ AI
                       </button>
                    </div>
                    <textarea 
                      rows={8} 
                      value={productDesc}
                      onChange={(e) => setProductDesc(e.target.value)}
                      placeholder="صف المنتج بالتفصيل أو استخدم الذكاء الاصطناعي..." 
                      className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-medium resize-none text-sm"
                    ></textarea>
                 </div>
              </div>

              <div className="flex gap-4 mt-12 border-t border-gray-100 pt-8">
                 <button className="flex-grow py-5 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-blue-200 text-lg hover:bg-blue-700 transition-all">نشر المنتج الآن</button>
                 <button onClick={() => setShowAddModal(false)} className="px-10 py-5 bg-gray-100 text-slate-500 rounded-[1.5rem] font-black text-lg">إلغاء</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
