
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useParams, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminProducts from './pages/Admin/Products';
import AdminBlog from './pages/Admin/Blog';
import AdminSettings from './pages/Admin/Settings';
import AdminAITools from './pages/Admin/AITools';
import AdminApiManagement from './pages/Admin/ApiManagement';
import AdminMultiSite from './pages/Admin/MultiSite';
import { PRODUCTS } from './constants';
import ProductCard from './components/ProductCard';
import AIChatBot from './components/AIChatBot';
import { trackTrend, updateMetaTags } from './lib/utils';

// مكون لمراقبة التحركات وتسجيل الإحصائيات
const RouteWatcher = () => {
  const location = useLocation();
  
  useEffect(() => {
    // تتبع الصفحة الحالية بشكل عام
    if (location.pathname === '/') {
      updateMetaTags('الرئيسية', 'اكتشف أحدث الإلكترونيات والمراجعات التقنية الاحترافية.');
    }
    window.scrollTo(0, 0);
  }, [location]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <RouteWatcher />
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/ai-tools" element={<AdminAITools />} />
        <Route path="/admin/multi-site" element={<AdminMultiSite />} />
        <Route path="/admin/api" element={<AdminApiManagement />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/blog" element={<AdminBlog />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        {/* Public Routes */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/product/archives/:id" element={<ProductDetails />} />
              <Route path="/p/:id" element={<ProductDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:postId" element={<BlogDetails />} />
              <Route path="/blog/archives/:postId" element={<BlogDetails />} />
              <Route path="/b/:postId" element={<BlogDetails />} />
            </Routes>
            <AIChatBot />
          </Layout>
        } />
      </Routes>
    </Router>
  );
};

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const products = PRODUCTS.filter((p) => p.category === categoryName);

  useEffect(() => {
    if (categoryName) {
      trackTrend('view', { category: categoryName });
      updateMetaTags(getArCategoryName(categoryName), `استكشف أفضل أجهزة الـ ${getArCategoryName(categoryName)} المختارة بعناية.`);
    }
  }, [categoryName]);

  function getArCategoryName(name?: string) {
    switch(name) {
      case 'Smartphones': return 'هواتف ذكية';
      case 'Laptops': return 'أجهزة لابتوب';
      case 'Audio': return 'صوتيات وسماعات';
      case 'Smartwatches': return 'ساعات ذكية';
      case 'Tablets': return 'أجهزة لوحية';
      default: return name || 'قسم غير معروف';
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
      <div className="mb-16 border-r-8 border-amber-500 pr-8">
        <h1 className="text-5xl font-black text-slate-900 mb-4">
          {getArCategoryName(categoryName)}
        </h1>
        <p className="text-gray-500 text-xl font-medium">نستعرض لك أفضل {products.length} أجهزة مختارة بعناية في هذا القسم.</p>
      </div>
      
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-gray-50 rounded-[4rem] border-2 border-dashed border-gray-200">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
             <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
          </div>
          <h2 className="text-3xl font-black text-gray-400 mb-4">لا توجد منتجات حالياً.</h2>
          <p className="text-gray-400 font-bold mb-8">نحن نعمل على إضافة أفضل الأجهزة قريباً في هذا القسم.</p>
          <a href="#/" className="px-8 py-4 bg-amber-600 text-white rounded-2xl font-black shadow-xl">العودة للرئيسية</a>
        </div>
      )}
    </div>
  );
};

export default App;
