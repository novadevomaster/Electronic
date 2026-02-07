
import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/Admin/Sidebar';
import {
  TrendingUp,
  Users,
  MousePointer2,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Globe,
  ChevronDown,
  Percent,
  Download,
  FileJson,
  Activity
} from 'lucide-react';
import { exportTrendsJSON } from '../../lib/utils';
import { TrendData } from '../../types';

const AdminDashboard: React.FC = () => {
  const [activeSite, setActiveSite] = useState('Current Site');
  const [isSiteSelectorOpen, setIsSiteSelectorOpen] = useState(false);
  const [trends, setTrends] = useState<TrendData[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('electronic_trends');
    if (saved) {
      setTrends(JSON.parse(saved));
    }
  }, []);

  const stats = [
    { label: 'إجمالي الزوار', value: '24,590', change: '+12.5%', isUp: true, icon: <Users className="text-blue-600" />, bg: 'bg-blue-50' },
    { label: 'نقرات الأفلييت', value: '1,240', change: '+8.2%', isUp: true, icon: <MousePointer2 className="text-purple-600" />, bg: 'bg-purple-50' },
    { label: 'الأرباح الكلية', value: '$3,450', change: '-2.4%', isUp: false, icon: <DollarSign className="text-green-600" />, bg: 'bg-green-50' },
    { label: 'معدل التحويل', value: '4.8%', change: '+1.1%', isUp: true, icon: <Percent className="text-orange-600" />, bg: 'bg-orange-50' },
  ];

  const latestTrend = trends.length > 0 ? trends[trends.length - 1] : null;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />

      <main className="flex-grow p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <div className="relative inline-block mb-2">
              <button
                onClick={() => setIsSiteSelectorOpen(!isSiteSelectorOpen)}
                className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm font-black text-[10px] text-blue-600 hover:bg-gray-50 transition-all uppercase tracking-widest"
              >
                <Globe className="w-4 h-4" />
                {activeSite}
                <ChevronDown className="w-4 h-4" />
              </button>
              {isSiteSelectorOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-2 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  {['Current Site', 'Electronic Gulf', 'Electronic Maghreb'].map(s => (
                    <button
                      key={s}
                      onClick={() => { setActiveSite(s); setIsSiteSelectorOpen(false); }}
                      className={`w-full text-right px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeSite === s ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-gray-50'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">مركز بيانات الشبكة (Hub)</h1>
            <p className="text-gray-500 font-bold font-sans text-sm">متابعة الترندات اليومية والأداء المالي لجميع المنصات المتصلة.</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={exportTrendsJSON}
              className="px-6 py-4 bg-white border border-gray-200 rounded-2xl font-black text-slate-700 shadow-sm hover:bg-gray-50 transition-all text-sm flex items-center gap-2"
            >
              <FileJson className="w-4 h-4 text-orange-500" />
              تصدير تقرير JSON
            </button>
            <button className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-lg shadow-slate-200 hover:bg-blue-600 transition-all flex items-center gap-2 text-sm">
              <Plus className="w-5 h-5" />
              إضافة محتوى ذكي
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl transition-transform group-hover:scale-110 duration-500 ${stat.bg}`}>
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-black ${stat.isUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.isUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-gray-400 font-black text-[10px] mb-2 uppercase tracking-[0.2em]">{stat.label}</h3>
              <p className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Trends Chart & Categories */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="font-black text-xl text-slate-900 flex items-center gap-2">
                <Activity className="w-6 h-6 text-blue-600" /> تحليل شعبية الأقسام (JSON Engine)
              </h3>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">محدث الآن</span>
            </div>

            {latestTrend ? (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {Object.entries(latestTrend.categoryDistribution).map(([cat, val]) => (
                    <div key={cat} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                      <p className="text-[10px] font-black text-gray-400 mb-2 uppercase">{cat}</p>
                      <p className="text-2xl font-black text-blue-600">{val}</p>
                    </div>
                  ))}
                </div>

                <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100">
                  <h4 className="font-black text-blue-900 text-sm mb-6 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> الكلمات الأكثر بحثاً اليوم
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {latestTrend.topSearches.length > 0 ? latestTrend.topSearches.map(s => (
                      <span key={s} className="px-4 py-2 bg-white rounded-xl text-xs font-black text-blue-600 shadow-sm border border-blue-50">#{s}</span>
                    )) : <span className="text-gray-400 text-xs font-bold italic">لا توجد عمليات بحث مسجلة لليوم</span>}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-gray-300">
                <FileJson className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-black">بانتظار تسجيل البيانات اليومية...</p>
              </div>
            )}
          </div>

          {/* n8n Status & Global Hub */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full opacity-5 arabesque-pattern"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-600 rounded-2xl"><Percent className="w-6 h-6" /></div>
                <h3 className="text-xl font-black">أتمتة الشبكة (Automation)</h3>
              </div>
              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
                  <div>
                    <span className="block text-sm font-black">نظام الأسعار n8n</span>
                    <span className="text-[10px] text-green-400 font-bold">متصل - يعمل الآن</span>
                  </div>
                  <div className="w-12 h-6 bg-blue-600 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                </div>
                <div className="flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                  <div>
                    <span className="block text-sm font-black">توليد المحتوى بـ AI</span>
                    <span className="text-[10px] text-amber-400 font-bold">جاهز للاستخدام</span>
                  </div>
                  <div className="w-12 h-6 bg-slate-800 rounded-full relative"><div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 font-bold leading-relaxed mb-8">يتم رصد كل تحركات المستخدم وتخزينها في هيكل JSON مركزي لتسهيل قراءتها من قبل السكربتات الخارجية.</p>
              <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-amber-500 hover:text-white transition-all">إدارة مفاتيح الـ API</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
