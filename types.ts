
export type Category = 'Smartphones' | 'Laptops' | 'Audio' | 'Smartwatches' | 'Tablets';
export type LinkStructure = 'post_name' | 'numeric' | 'short';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  specs: Record<string, string>;
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  views?: number;
  clicks?: number;
}

export interface TrendData {
  date: string;
  topSearches: string[];
  mostClickedProducts: { productId: string; name: string; count: number }[];
  categoryDistribution: Record<string, number>;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  status?: 'published' | 'draft' | 'scheduled';
}

export interface ApiKey {
  id: string;
  key: string;
  name: string;
  status: 'active' | 'revoked';
  scopes: ('read_stats' | 'manage_products' | 'manage_blog' | 'all')[];
  createdAt: string;
}

export interface RemoteSite {
  id: string;
  url: string;
  name: string;
  apiKey: string;
  status: 'connected' | 'error';
  lastSync: string;
  stats: {
    visitors: number;
    clicks: number;
    revenue: number;
    conversionRate: number;
  };
}

export interface AdminSettingsState {
  siteNameAr: string;
  siteNameEn: string;
  metaDescription: string;
  primaryColor: string;
  linkStructure: LinkStructure;
  autoUpdatePrices: boolean;
  n8nWebhookUrl?: string;
}
