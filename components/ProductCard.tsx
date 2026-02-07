
import React from 'react';
import { Star, ChevronLeft, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { generateLink } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-white rounded-[3rem] shadow-sm hover:shadow-2xl hover:shadow-amber-900/10 transition-all duration-500 border border-amber-100/50 overflow-hidden flex flex-col h-full relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.isBestSeller && (
          <div className="absolute top-6 right-6 gold-gradient text-white text-[10px] font-black px-4 py-2 rounded-full shadow-xl flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> الأكثر طلباً
          </div>
        )}
      </div>
      
      <div className="p-8 flex flex-col flex-grow bg-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
            {product.category === 'Smartphones' ? 'هاتف ذكي' : 'إصدار فاخر'}
          </span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-black text-slate-900">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-600 transition-colors mb-3 line-clamp-1 leading-tight">
          {product.name}
        </h3>
        
        <p className="text-slate-400 text-sm font-medium mb-8 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-stone-50">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight">${product.price}</span>
            </div>
          </div>
          
          <Link 
            to={generateLink('product', product)}
            className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-amber-500 hover:scale-110 transition-all shadow-xl shadow-slate-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
