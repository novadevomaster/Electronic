
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FileText,
  Settings,
  Users,
  ExternalLink,
  BarChart3,
  LogOut,
  Cpu,
  Sparkles,
  Key,
  Globe
} from 'lucide-react';

const AdminSidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'لوحة التحكم', icon: <LayoutDashboard />, path: '/admin' },
    { name: 'أدوات AI', icon: <Sparkles />, path: '/admin/ai-tools' },
    { name: 'مواقع الهب (Multi)', icon: <Globe />, path: '/admin/multi-site' },
    { name: 'إدارة الـ API', icon: <Key />, path: '/admin/api' },
    { name: 'إدارة المنتجات', icon: <Package />, path: '/admin/products' },
    { name: 'المدونة', icon: <FileText />, path: '/admin/blog' },
    { name: 'الإعدادات', icon: <Settings />, path: '/admin/settings' },
  ];

  return (
    <aside className="w-72 bg-slate-900 h-screen sticky top-0 flex flex-col border-l border-slate-800">
      <div className="p-8 border-b border-slate-800">
        <Link to="/" className="flex items-center gap-3 text-white font-black text-2xl">
          <Cpu className="w-8 h-8 text-blue-500" />
          <span>إلكترونيك</span>
        </Link>
        <span className="text-[10px] bg-blue-600/20 text-blue-400 px-2 py-1 rounded-md font-bold mt-2 inline-block uppercase tracking-widest">Admin Panel Hub</span>
      </div>

      <nav className="flex-grow p-6 space-y-2 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all ${isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              <span className={isActive ? 'text-white' : 'text-slate-500'}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <Link to="/" className="flex items-center gap-4 px-4 py-4 text-slate-400 font-bold hover:text-white transition-colors">
          <ExternalLink className="w-5 h-5" />
          معاينة الموقع
        </Link>
        <button className="w-full flex items-center gap-4 px-4 py-4 text-red-400 font-bold hover:bg-red-500/10 rounded-2xl transition-all">
          <LogOut className="w-5 h-5" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
