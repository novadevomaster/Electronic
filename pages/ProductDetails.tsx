
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Star, CheckCircle2, AlertCircle, Award, Share2 } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { slugify, trackTrend, updateMetaTags } from '../lib/utils';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const found = PRODUCTS.find(p => p.id === id || slugify(p.name) === id);
    if (found) {
      setProduct(found);
      trackTrend('view', { productId: found.id, category: found.category });
      updateMetaTags(found.name, found.description, found.image);
    }
    window.scrollTo(0, 0);
  }, [id]);

  const handleAffiliateClick = () => {
    if (product) {
      trackTrend('click', { id: product.id, name: product.name });
    }
  };

  if (!product) return (
    <div className="h-screen flex items-center justify-center">
      <div className="text-center animate-pulse">
        <h2 className="text-2xl font-bold text-gray-400">جاري تحميل المنتج...</h2>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="aspect-square bg-white rounded-[2.5rem] overflow-hidden border border-amber-100 shadow-sm relative group">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <button className="absolute bottom-6 right-6 p-4 bg-white/80 backdrop-blur-md rounded-2xl text-slate-900 shadow-lg hover:bg-white transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-full mb-4 uppercase tracking-widest">{product.brand}</span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{product.name}</h1>
            <div className="flex items-center space-x-6">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                ))}
                <span className="ml-2 text-slate-900 font-bold">{product.rating}</span>
              </div>
              <span className="text-gray-400 text-sm">{product.reviewCount}+ مراجعة موثقة</span>
            </div>
          </div>

          <div className="mb-10 p-8 bg-stone-50 rounded-3xl border border-amber-100 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-20"></div>
             <div className="flex items-center space-x-4 mb-4">
                <span className="text-4xl font-black text-slate-900">${product.price}</span>
                {product.oldPrice && (
                  <span className="text-xl text-gray-400 line-through">${product.oldPrice}</span>
                )}
                <span className="px-3 py-1 bg-green-500 text-white text-[10px] font-black rounded-full mr-4 uppercase">متاح الآن</span>
             </div>
             <p className="text-gray-600 leading-relaxed mb-8 font-medium">{product.description}</p>
             <a 
              href={product.affiliateUrl} 
              target="_blank" 
              onClick={handleAffiliateClick}
              className="w-full py-5 gold-gradient text-white rounded-2xl font-black text-lg hover:opacity-90 transition-all shadow-xl shadow-amber-900/20 flex items-center justify-center group"
             >
               اذهب للمتجر واحصل على أفضل سعر
             </a>
             <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest">تحقق من التوفر - قد تتغير الأسعار حسب المنطقة.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <h4 className="flex items-center text-green-600 font-black uppercase text-xs tracking-widest gap-2">
                <CheckCircle2 className="w-4 h-4" /> نقاط القوة
              </h4>
              <ul className="space-y-2">
                {product.pros.map((pro, i) => (
                  <li key={i} className="text-sm text-gray-600 font-bold flex items-start">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 ml-3 shrink-0"></span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="flex items-center text-red-600 font-black uppercase text-xs tracking-widest gap-2">
                <AlertCircle className="w-4 h-4" /> التحديات
              </h4>
              <ul className="space-y-2">
                {product.cons.map((con, i) => (
                  <li key={i} className="text-sm text-gray-600 font-bold flex items-start">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 ml-3 shrink-0"></span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
