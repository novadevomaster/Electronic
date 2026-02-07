
import { LinkStructure, TrendData } from '../types';

/**
 * تحويل النص إلى رابط صديق لمحركات البحث (Slug)
 */
export const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\u0600-\u06FFa-z0-9-]+/g, '')
    .replace(/-+/g, '-');
};

/**
 * تحديث بيانات الـ SEO في الـ Head تلقائياً
 */
export const updateMetaTags = (title: string, description: string, image?: string) => {
  document.title = `${title} | إلكترونيك`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);

  // OG Tags for Social Media
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg && image) ogImg.setAttribute('content', image);
};

/**
 * إدارة نظام الترندات (Trends Management)
 * يسجل الزيارات، النقرات، والبحث في ملف JSON محلي
 */
export const trackTrend = (type: 'view' | 'click' | 'search', data: any) => {
  const trendsRaw = localStorage.getItem('electronic_trends');
  let trends: TrendData[] = trendsRaw ? JSON.parse(trendsRaw) : [];

  const today = new Date().toISOString().split('T')[0];
  let dailyTrend = trends.find(t => t.date === today);

  if (!dailyTrend) {
    dailyTrend = {
      date: today,
      topSearches: [],
      mostClickedProducts: [],
      categoryDistribution: {
        'Smartphones': 0,
        'Laptops': 0,
        'Audio': 0,
        'Smartwatches': 0,
        'Tablets': 0
      }
    };
    trends.push(dailyTrend);
  }

  if (type === 'search') {
    dailyTrend.topSearches = [...new Set([...dailyTrend.topSearches, data])].slice(0, 10);
  } else if (type === 'click') {
    const existing = dailyTrend.mostClickedProducts.find(p => p.productId === data.id);
    if (existing) {
      existing.count++;
    } else {
      dailyTrend.mostClickedProducts.push({ productId: data.id, name: data.name, count: 1 });
    }
  } else if (type === 'view') {
    if (data.category && dailyTrend.categoryDistribution[data.category] !== undefined) {
      dailyTrend.categoryDistribution[data.category]++;
    }
  }

  localStorage.setItem('electronic_trends', JSON.stringify(trends.slice(-30))); // الاحتفاظ بآخر 30 يوم فقط
};

export const exportTrendsJSON = () => {
  const trendsRaw = localStorage.getItem('electronic_trends');
  if (!trendsRaw) {
    alert('لا توجد بيانات كافية للتصدير بعد.');
    return;
  }
  const blob = new Blob([trendsRaw], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `electronic-analytics-hub-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const getLinkStructure = (): LinkStructure => {
  return (localStorage.getItem('electronic_link_structure') as LinkStructure) || 'post_name';
};

export const generateLink = (type: 'product' | 'blog', item: { id: string; name?: string; title?: string }) => {
  const structure = getLinkStructure();
  const identifier = (item.name || item.title) ? slugify(item.name || item.title || '') : item.id;

  switch (structure) {
    case 'numeric':
      return `/${type}/archives/${item.id}`;
    case 'short':
      return `/${type === 'product' ? 'p' : 'b'}/${item.id}`;
    case 'post_name':
    default:
      return `/${type}/${identifier}`;
  }
};
