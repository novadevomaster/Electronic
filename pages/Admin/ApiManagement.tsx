
import React, { useState } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import { Shield, Key, Plus, Copy, Trash2, CheckCircle2, AlertCircle, RefreshCw, Zap } from 'lucide-react';
import { ApiKey } from '../../types';

const AdminApiManagement: React.FC = () => {
  const [keys, setKeys] = useState<ApiKey[]>([
    { id: '1', name: 'n8n Workflow - Auto Blog', key: 'tv_live_4920kL9...sk82', status: 'active', scopes: ['read_stats', 'manage_blog'], createdAt: '2024-03-20' },
    { id: '2', name: 'Price Monitor Tool', key: 'tv_live_8811mN3...p001', status: 'active', scopes: ['manage_products'], createdAt: '2024-03-22' },
  ]);

  const [isCreating, setIsCreating] = useState(false);

  const generateKey = () => {
    const newKey: ApiKey = {
      id: Math.random().toString(),
      name: 'New Integration Key',
      key: 'tv_live_' + Math.random().toString(36).substring(7) + '...',
      status: 'active',
      scopes: ['read_stats'],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setKeys([...keys, newKey]);
    setIsCreating(false);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">إدارة مفاتيح الـ API</h1>
            <p className="text-gray-500 font-medium font-sans">قم بإنشاء مفاتيح للربط مع n8n أو لوحات إدارة خارجية.</p>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3"
          >
            <Plus className="w-6 h-6" />
            إنشاء مفتاح جديد
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Active Keys Table */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-black text-slate-900 flex items-center gap-2">
                  <Key className="w-5 h-5 text-blue-600" /> المفاتيح النشطة
                </h3>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-4">اسم المفتاح</th>
                      <th className="px-8 py-4">المفتاح</th>
                      <th className="px-8 py-4">الصلاحيات</th>
                      <th className="px-8 py-4">الحالة</th>
                      <th className="px-8 py-4">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {keys.map((k) => (
                      <tr key={k.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6">
                           <p className="font-bold text-slate-700">{k.name}</p>
                           <span className="text-[10px] text-gray-400">أنشئ في {k.createdAt}</span>
                        </td>
                        <td className="px-8 py-6 font-mono text-xs text-blue-600 font-bold tracking-tighter">{k.key}</td>
                        <td className="px-8 py-6">
                           <div className="flex flex-wrap gap-1">
                              {k.scopes.map(s => (
                                <span key={s} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-black">{s}</span>
                              ))}
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className={`px-3 py-1 rounded-full text-[10px] font-black ${k.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                             {k.status === 'active' ? 'نشط' : 'معطل'}
                           </span>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex gap-2">
                              <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="نسخ المفتاح"><Copy className="w-4 h-4" /></button>
                              <button className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="إبطال"><Trash2 className="w-4 h-4" /></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>

          {/* Integration Guide */}
          <div className="space-y-8">
             <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden">
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-blue-600 rounded-xl"><Zap className="w-5 h-5" /></div>
                      <h3 className="text-xl font-black">أتمتة n8n</h3>
                   </div>
                   <p className="text-slate-400 text-sm mb-6 leading-relaxed font-medium">استخدم مفاتيح الـ API لربط موقعك بمهام تلقائية مثل تحديث الأسعار أو النشر التلقائي للمقالات.</p>
                   <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                     <RefreshCw className="w-4 h-4" /> ربط الـ Webhook
                   </button>
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/20 blur-3xl rounded-full"></div>
             </div>

             <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h3 className="font-black text-slate-900 mb-6">قواعد الأمان</h3>
                <div className="space-y-4">
                   <div className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <p className="text-xs font-bold text-slate-500">لا تشارك مفاتيح الـ Secret في جافا سكريبت بالواجهة الأمامية.</p>
                   </div>
                   <div className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <p className="text-xs font-bold text-slate-500">استخدم أقل صلاحيات ممكنة لكل مفتاح API.</p>
                   </div>
                   <div className="flex gap-3 items-start">
                      <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
                      <p className="text-xs font-bold text-slate-500">قم بتحديث المفاتيح كل 90 يوماً لضمان الأمان.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* New Key Modal (Mock) */}
      {isCreating && (
        <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
              <h3 className="text-2xl font-black text-slate-900 mb-6">توليد مفتاح API جديد</h3>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500">اسم التكامل</label>
                    <input type="text" placeholder="مثال: n8n Workflow" className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none font-bold" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500">الصلاحيات</label>
                    <div className="grid grid-cols-2 gap-2">
                       {['Stats', 'Products', 'Blog', 'Settings'].map(s => (
                         <div key={s} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-xs font-bold">{s}</span>
                         </div>
                       ))}
                    </div>
                 </div>
                 <div className="flex gap-4 pt-4">
                    <button onClick={generateKey} className="flex-grow py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg">توليد الآن</button>
                    <button onClick={() => setIsCreating(false)} className="px-8 py-4 bg-gray-100 text-slate-500 rounded-2xl font-black">إلغاء</button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminApiManagement;
