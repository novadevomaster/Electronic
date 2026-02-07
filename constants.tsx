
import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'آيفون 15 برو ماكس',
    brand: 'Apple',
    category: 'Smartphones',
    price: 1199,
    oldPrice: 1299,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewCount: 1250,
    description: 'يتميز هاتف iPhone 15 Pro Max بتصميم من التيتانيوم القوي والخفيف، مع زر إجراءات جديد، وترقيات قوية للكاميرا، وشريحة A17 Pro لأداء من المستوى التالي.',
    specs: {
      'الشاشة': '6.7 بوصة Super Retina XDR',
      'المعالج': 'A17 Pro chip',
      'الكاميرا': '48MP Main | 12MP Ultra Wide | 12MP Telephoto',
      'البطارية': 'تصل إلى 29 ساعة تشغيل فيديو'
    },
    pros: ['تصميم تيتانيوم مذهل', 'أداء جبار بمعالج A17 Pro', 'نظام كاميرا احترافي'],
    cons: ['سعر مرتفع جداً', 'سرعة شحن بطيئة نسبياً'],
    affiliateUrl: 'https://amazon.com/iphone15promax',
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: '2',
    name: 'ماك بوك برو M3 Max',
    brand: 'Apple',
    category: 'Laptops',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewCount: 450,
    description: 'الأجهزة الأكثر تقدماً التي تم بناؤها على الإطلاق لجهاز كمبيوتر شخصي. تجلب شرائح M3 وM3 Pro وM3 Max قفزة هائلة في الأداء للمحترفين.',
    specs: {
      'الذاكرة': 'تصل إلى 128GB Unified Memory',
      'التخزين': 'تصل إلى 8TB SSD',
      'الشاشة': 'Liquid Retina XDR',
      'البطارية': 'تصل إلى 22 ساعة'
    },
    pros: ['قوة معالجة خارقة', 'أفضل شاشة في فئتها', 'عمر بطارية استثنائي'],
    cons: ['سعر مرتفع للطراز الأساسي'],
    affiliateUrl: 'https://amazon.com/macbookm3',
    isFeatured: true
  },
  {
    id: '3',
    name: 'سماعات سوني WH-1000XM5',
    brand: 'Sony',
    category: 'Audio',
    price: 399,
    oldPrice: 449,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviewCount: 3200,
    description: 'رائدة في إلغاء الضوضاء، جودة صوت استثنائية، ومكالمات واضحة تماماً بدون استخدام اليدين.',
    specs: {
      'النوع': 'Over-ear',
      'البطارية': '30 ساعة',
      'إلغاء الضوضاء': 'نعم (الأفضل في العالم)',
      'الاتصال': 'Bluetooth 5.2'
    },
    pros: ['أفضل عزل صوتي', 'تصميم مريح جداً', 'جودة مكالمات ممتازة'],
    cons: ['لا تدعم الطي بالكامل'],
    affiliateUrl: 'https://amazon.com/sonywh1000xm5',
    isBestSeller: true
  },
  {
    id: '4',
    name: 'ساعة سامسونج جالكسي 6',
    brand: 'Samsung',
    category: 'Smartwatches',
    price: 299,
    oldPrice: 349,
    image: 'https://images.unsplash.com/photo-1544117518-30dd5ff7a986?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    reviewCount: 980,
    description: 'تتبع نوم متقدم، مراقبة نبضات القلب بدقة، وتصميم رياضي أنيق يناسب كل الأوقات.',
    specs: {
      'النظام': 'Wear OS 4',
      'البطارية': 'حتى 40 ساعة',
      'الشاشة': 'Super AMOLED',
      'المقاومة': '5ATM + IP68'
    },
    pros: ['تكامل رائع مع أندرويد', 'شاشة ساطعة جداً', 'وزن خفيف'],
    cons: ['عمر البطارية متوسط'],
    affiliateUrl: '#',
    isFeatured: false,
    isBestSeller: true
  },
  {
    id: '5',
    name: 'آيباد برو M2',
    brand: 'Apple',
    category: 'Tablets',
    price: 799,
    oldPrice: 899,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewCount: 1500,
    description: 'أداء مذهل وشاشة متطورة بشكل لا يصدق. شريحة M2 تجعل منه أسرع جهاز تابلت في العالم.',
    specs: {
      'المعالج': 'Apple M2',
      'الشاشة': 'Liquid Retina 11"',
      'القلم': 'يدعم Apple Pencil 2',
      'المنفذ': 'USB-C Thunderbolt'
    },
    pros: ['سرعة فائقة', 'شاشة بروموشن 120 هرتز', 'نظام صوتي ممتاز'],
    cons: ['نظام iPadOS لا يزال محدوداً'],
    affiliateUrl: '#',
    isFeatured: true
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'أفضل 10 أدوات تقنية لزيادة إنتاجيتك في 2024',
    excerpt: 'اكتشف الأدوات التقنية الأساسية التي ستساعدك على العمل بذكاء وسرعة أكبر هذا العام.',
    content: `في عالم التكنولوجيا المتسارع، لم تعد الأدوات مجرد كماليات، بل أصبحت ضرورة لزيادة الكفاءة.
    
    1. الشاشات المنحنية: تساعد على تقليل إجهاد العين وتوفير مساحة عمل أوسع.
    2. لوحات المفاتيح الميكانيكية: توفر تجربة كتابة مريحة وسريعة للمبرمجين والكتاب.
    3. سماعات عزل الضوضاء: ضرورية للتركيز في البيئات الصاخبة.
    
    اكتشف المزيد في مراجعتنا التفصيلية لكل أداة وكيف يمكن أن تغير سير عملك اليومي...`,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800',
    date: '15 أكتوبر 2023',
    author: 'سارة أحمد',
    category: 'أدلة الشراء',
    readTime: '8 دقائق'
  },
  {
    id: 'b2',
    title: 'مقارنة شاملة: سامسونج جالكسي S24 ضد آيفون 15 برو',
    excerpt: 'نحلل المواصفات وجودة الكاميرا والنظام لنرى أي هاتف يستحق الشراء فعلاً.',
    content: `تستمر المنافسة الأزلية بين آبل وسامسونج في تقديم أفضل ما لديها. هذا العام، نرى تركيزاً كبيراً على الذكاء الاصطناعي في جالكسي S24، بينما تراهن آبل على التيتانيوم وقوة المعالج A17 Pro.
    
    من ناحية الكاميرا، يتفوق سامسونج في التقريب البصري، بينما تحافظ آبل على صدارتها في تصوير الفيديو السينمائي.
    
    أيهما تختار؟ يعتمد الأمر على نظام التشغيل الذي تفضله واحتياجاتك اليومية...`,
    image: 'https://images.unsplash.com/photo-1556656793-062ff98782bd?auto=format&fit=crop&q=80&w=800',
    date: '2 نوفمبر 2023',
    author: 'محمد التكنولوجي',
    category: 'مراجعات',
    readTime: '12 دقيقة'
  }
];
