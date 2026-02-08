-- Enable UUID extension for unique identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- 1. Users Table (Admins & Staff)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(20) DEFAULT 'admin' CHECK (role IN ('admin', 'editor', 'viewer')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- 2. Categories Table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    icon_name VARCHAR(50),
    -- Lucide icon name
    parent_id UUID REFERENCES categories(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- 3. Products Table (The Core Affiliate Items)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    content TEXT,
    -- Detailed review or description
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    -- For showing discounts
    currency VARCHAR(10) DEFAULT 'USD',
    -- Affiliate Specifics
    affiliate_link TEXT NOT NULL,
    vendor VARCHAR(50) NOT NULL,
    -- e.g., 'Amazon', 'Noon', 'AliExpress'
    -- Media
    image_url TEXT NOT NULL,
    gallery_images TEXT [],
    -- Array of additional image URLs
    -- Organization
    category_id UUID REFERENCES categories(id),
    tags TEXT [],
    -- Status & Metrics
    is_featured BOOLEAN DEFAULT false,
    rating DECIMAL(2, 1) DEFAULT 0.0,
    reviews_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- 4. Blog Posts (For SEO & Content Marketing)
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    image_url TEXT,
    author_id UUID REFERENCES users(id),
    category_id UUID REFERENCES categories(id),
    published BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- 5. Clicks/Analytics (Track Affiliate Performance)
CREATE TABLE affiliate_clicks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id),
    clicked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    -- Visitor Info (Anonymized if needed)
    visitor_ip VARCHAR(45),
    user_agent TEXT,
    referrer TEXT,
    country_code VARCHAR(2)
);
-- 6. Site Settings (Dynamic Configuration)
CREATE TABLE site_settings (
    key VARCHAR(50) PRIMARY KEY,
    value TEXT,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- Indexes for Performance
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_blog_slug ON blog_posts(slug);
CREATE INDEX idx_clicks_product ON affiliate_clicks(product_id);
CREATE INDEX idx_clicks_date ON affiliate_clicks(clicked_at);
-- Insert Default Categories (Sample Data)
INSERT INTO categories (name, slug, description, icon_name)
VALUES (
        'Smartphones',
        'smartphones',
        'Latest mobile phones and accessories',
        'Smartphone'
    ),
    (
        'Laptops',
        'laptops',
        'High performance laptops and notebooks',
        'Laptop'
    ),
    (
        'Audio',
        'audio',
        'Headphones, speakers and audio gear',
        'Headphones'
    ),
    (
        'Smart Home',
        'smart-home',
        'Automation and smart devices',
        'Home'
    );
-- Insert Initial Admin User (Password should be hashed in real app: 'password123')
-- This is a placeholder. You should update the password hash.
INSERT INTO users (email, password_hash, full_name, role)
VALUES (
        'admin@electronic.com',
        '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'Admin User',
        'admin'
    );