
import React, { useState } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { Globe, Plus, Activity, ExternalLink, Link as LinkIcon, RefreshCw, BarChart3, MoreVertical, LayoutGrid } from 'lucide-react';
import { RemoteSite } from '../../types';

const AdminMultiSite: React.FC = () => {
   const [sites, setSites] = useState<RemoteSite[]>([
      {
         id: '1',
         name: 'إلكترونيك - الخليج',
         url: 'gulf.electronic.com',
         apiKey: 'tv_live_xxx...',
         status: 'connected',
         lastSync: 'منذ 5 دقائق',
         stats: { visitors: 12400, clicks: 890, revenue: 1500 }
      },
      {
         id: '2',
         name: 'إلكترونيك - المغرب العربي',
         url: 'maghreb.electronic.com',
         apiKey: 'tv_live_yyy...',
         status: 'connected',
         lastSync: 'منذ 12 ساعة',
         stats: { visitors: 8200, clicks: 450, revenue: 650 }
      }
   ]);

   return (
      <div className="flex bg-gray-50 min-h-screen">
         <AdminSidebar />
         <main className="flex-grow p-10 overflow-y-auto">
            <header className="flex justify-between items-center mb-12">
               <div>
                  <h1 className="text-3xl font-black text-slate-900 mb-2">إدارة المواقع المتعددة (Hub)</h1>
                  <p className="text-gray-500 font-medium">تحكم في جميع منصاتك وتابع إحصائياتها من لوحة واحدة عبر الـ API.</p>
               </div>
               <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3">
                  <Plus className="w-6 h-6" />
                  إضافة موقع جديد للهب
               </button>
            </header>

            {/* Global Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
               {[
                  { label: 'إجمالي الزوار (الشبكة)', value: '20,600', icon: <Activity />, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'إجمالي النقرات', value: '1,340', icon: <LinkIcon />, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { label: 'الأرباح الكلية (يومي)', value: '$2,150', icon: <BarChart3 />, color: 'text-green-600', bg: 'bg-green-50' },
               ].map((s, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                     <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${s.bg} ${s.color}`}>
                        {s.icon}
                     </div>
                     <h4 className="text-gray-400 font-bold text-xs mb-2 uppercase tracking-widest">{s.label}</h4>
                     <p className="text-3xl font-black text-slate-900">{s.value}</p>
                  </div>
               ))}
            </div>

            {/* Remote Sites Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {sites.map(site => (
                  <div key={site.id} className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                     <div className="p-8 border-b border-gray-50 flex justify-between items-start">
                        <div className="flex items-center gap-4">
                           <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black">
                              <Globe className="w-8 h-8" />
                           </div>
                           <div>
                              <h3 className="text-xl font-black text-slate-900">{site.name}</h3>
                              <a href={`https://${site.url}`} target="_blank" className="text-xs font-bold text-blue-500 flex items-center gap-1 hover:underline">
                                 {site.url} <ExternalLink className="w-3 h-3" />
                              </a>
                           </div>
                        </div>
                        <div className="flex items-center gap-2">
                           <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black rounded-full uppercase flex items-center gap-1">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> متصل
                           </span>
                           <button className="p-2 text-gray-400 hover:text-slate-900"><MoreVertical className="w-5 h-5" /></button>
                        </div>
                     </div>

                     <div className="p-8 grid grid-cols-3 gap-4 border-b border-gray-50 bg-gray-50/50">
                        <div className="text-center">
                           <p className="text-[10px] font-black text-gray-400 mb-1 uppercase">الزوار</p>
                           <p className="text-lg font-black text-slate-700">{site.stats.visitors.toLocaleString()}</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[10px] font-black text-gray-400 mb-1 uppercase">النقرات</p>
                           <p className="text-lg font-black text-slate-700">{site.stats.clicks}</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[10px] font-black text-gray-400 mb-1 uppercase">الأرباح</p>
                           <p className="text-lg font-black text-green-600">${site.stats.revenue}</p>
                        </div>
                     </div>

                     <div className="p-6 flex justify-between items-center bg-white">
                        <p className="text-[10px] font-bold text-gray-400 italic">آخر مزامنة: {site.lastSync}</p>
                        <div className="flex gap-2">
                           <button className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-black flex items-center gap-2 hover:bg-blue-600 transition-all">
                              <LayoutGrid className="w-3.5 h-3.5" /> دخول اللوحة
                           </button>
                           <button className="p-2 bg-gray-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all">
                              <RefreshCw className="w-4 h-4" />
                           </button>
                        </div>
                     </div>
                  </div>
               ))}

               {/* Add New Site Card Placeholder */}
               <div className="border-2 border-dashed border-gray-200 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center group hover:border-blue-400 transition-all cursor-pointer">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-all">
                     <Plus className="w-8 h-8 text-gray-300 group-hover:text-blue-500" />
                  </div>
                  <h4 className="text-xl font-black text-gray-400 group-hover:text-blue-600">ربط موقع إلكترونيك آخر</h4>
                  <p className="text-xs font-bold text-gray-300 mt-2">ستحتاج إلى رابط الموقع ومفتاح API Key بصلاحية "read_stats".</p>
               </div>
            </div>
         </main>
      </div>
   );
};

export default AdminMultiSite;
