# Astra Database Schema - SQL Reference

## Complete Database Schema for Supabase

Copy and paste this entire schema into Supabase SQL Editor to set up your database.

```sql
-- ============================================
-- ASTRA E-COMMERCE DATABASE SCHEMA
-- PostgreSQL (Supabase)
-- ============================================

-- ============================================
-- 1. PRODUCTS TABLE (Unified for all categories)
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL, -- 'shoe', 'cloth', 'accessory'
  image_url VARCHAR(500),
  brand VARCHAR(100),
  color VARCHAR(100),
  size VARCHAR(50),
  stock_quantity INTEGER DEFAULT 0,
  rating DECIMAL(3, 2),
  reviews_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 2. CLOTH DETAILS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS cloth_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  material VARCHAR(100),
  fit_type VARCHAR(50), -- 'slim', 'regular', 'loose'
  gender VARCHAR(20), -- 'male', 'female', 'unisex'
  care_instructions TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 3. SHOE DETAILS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS shoe_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  shoe_type VARCHAR(100), -- 'running', 'casual', 'sports'
  sole_material VARCHAR(100),
  cushioning_type VARCHAR(100),
  gender VARCHAR(20), -- 'male', 'female', 'unisex'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 4. USER PROFILES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar_url VARCHAR(500),
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 5. LANDING PAGES TABLE (For customization)
-- ============================================
CREATE TABLE IF NOT EXISTS landing_pages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section_name VARCHAR(100) NOT NULL, -- 'hero', 'featured', 'collections'
  title VARCHAR(255),
  description TEXT,
  image_url VARCHAR(500),
  background_color VARCHAR(20),
  text_color VARCHAR(20),
  button_text VARCHAR(100),
  button_link VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 6. FAVORITES/WISHLIST TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, product_id)
);

-- ============================================
-- 7. ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  total_amount DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'cancelled'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 8. ORDER ITEMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Products indexes
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products(created_at);

-- Cloth data indexes
CREATE INDEX IF NOT EXISTS idx_cloth_data_product_id ON cloth_data(product_id);

-- Shoe data indexes
CREATE INDEX IF NOT EXISTS idx_shoe_data_product_id ON shoe_data(product_id);

-- Landing pages indexes
CREATE INDEX IF NOT EXISTS idx_landing_pages_section ON landing_pages(section_name);
CREATE INDEX IF NOT EXISTS idx_landing_pages_active ON landing_pages(is_active);
CREATE INDEX IF NOT EXISTS idx_landing_pages_order ON landing_pages(display_order);

-- Favorites indexes
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_product_id ON favorites(product_id);

-- Orders indexes
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);

-- Order items indexes
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- ============================================
-- SAMPLE DATA (Optional)
-- ============================================

-- Insert sample products
INSERT INTO products (name, price, category, brand, color, size, description, stock_quantity, rating, reviews_count)
VALUES 
  ('Astra Air Max Elite', 8999, 'shoe', 'Astra', 'Black', '10', 'Premium running shoes with advanced cushioning', 50, 4.8, 125),
  ('Astra Urban Runner', 7499, 'shoe', 'Astra', 'White', '9', 'Lightweight urban shoes for everyday comfort', 35, 4.5, 89),
  ('Astra Classic T-Shirt', 1299, 'cloth', 'Astra', 'Navy', 'M', 'High-quality classic cotton t-shirt', 100, 4.3, 234),
  ('Astra Performance Hoodie', 2999, 'cloth', 'Astra', 'Gray', 'L', 'Comfortable hoodie with modern design', 45, 4.6, 142),
  ('Astra Sports Cap', 799, 'accessory', 'Astra', 'Black', 'One Size', 'Stylish sports cap for all occasions', 120, 4.2, 67),
  ('Astra Gym Bag', 2499, 'accessory', 'Astra', 'Black', 'One Size', 'Durable gym bag with multiple compartments', 40, 4.7, 103);

-- Insert sample landing page sections
INSERT INTO landing_pages (section_name, title, description, background_color, text_color, button_text, button_link, display_order, is_active)
VALUES 
  ('hero', 'Welcome to Astra', 'Discover premium products crafted for excellence', '#667eea', '#ffffff', 'Shop Now', '/store', 1, true),
  ('featured', 'Featured Collection', 'Check out our latest and most popular items', '#ffffff', '#000000', 'View Collection', '/store', 2, true),
  ('sale', 'Special Offers', 'Limited time offers on selected items', '#f7f7f7', '#000000', 'Shop Sale', '/store', 3, true);
```

---

## Verification Queries

After creating the schema, verify everything is set up correctly:

```sql
-- Check all tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Expected tables:
-- - products
-- - cloth_data
-- - shoe_data
-- - user_profiles
-- - landing_pages
-- - favorites
-- - orders
-- - order_items

-- Count records in each table
SELECT 'products' as table_name, COUNT(*) as row_count FROM products
UNION ALL
SELECT 'cloth_data', COUNT(*) FROM cloth_data
UNION ALL
SELECT 'shoe_data', COUNT(*) FROM shoe_data
UNION ALL
SELECT 'user_profiles', COUNT(*) FROM user_profiles
UNION ALL
SELECT 'landing_pages', COUNT(*) FROM landing_pages
UNION ALL
SELECT 'favorites', COUNT(*) FROM favorites
UNION ALL
SELECT 'orders', COUNT(*) FROM orders
UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items;

-- Check landing pages (should show 3 rows after sample data)
SELECT section_name, title, is_active FROM landing_pages ORDER BY display_order;

-- Check products (should show 6 rows after sample data)
SELECT name, price, category FROM products;
```

---

## Important Notes

1. **UUIDs**: All primary keys use UUID (UUID v4) for better security and scalability
2. **Timestamps**: Automatically set created_at and updated_at
3. **Foreign Keys**: Cascading deletes - deleting a product removes related data
4. **Indexes**: Created for frequently queried columns for performance
5. **Unique Constraints**: favorites table prevents duplicate favorites per user

---

## Running the Schema

### Method 1: Copy-Paste in Supabase
1. Login to Supabase Dashboard
2. Go to SQL Editor
3. Click "New Query"
4. Paste the entire schema above
5. Click "Run"
6. ✅ All tables created

### Method 2: Use included file
```bash
# The schema is also available in:
# /server/supabase-schema.sql
```

### Method 3: From Backend
```bash
# Run the seed script which uses the schema
cd server
node seed-data.js
```

---

## Common Queries for Reference

### Get All Products with Details
```sql
SELECT p.*, 
  CASE 
    WHEN p.category = 'cloth' THEN (SELECT ROW_TO_JSON(c) FROM cloth_data c WHERE c.product_id = p.id)
    WHEN p.category = 'shoe' THEN (SELECT ROW_TO_JSON(s) FROM shoe_data s WHERE s.product_id = p.id)
  END as category_details
FROM products p;
```

### Get User with Orders
```sql
SELECT u.*, COUNT(o.id) as total_orders, SUM(o.total_amount) as total_spent
FROM user_profiles u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.email = 'user@example.com'
GROUP BY u.id;
```

### Get Active Landing Sections
```sql
SELECT * FROM landing_pages 
WHERE is_active = true 
ORDER BY display_order;
```

### Get Product with Favorites Count
```sql
SELECT p.*, COUNT(f.id) as favorites_count
FROM products p
LEFT JOIN favorites f ON p.id = f.product_id
GROUP BY p.id;
```

---

## Backup & Export

To backup your database:

```bash
# Using Supabase UI:
# 1. Go to Project Settings
# 2. Click "Backups"
# 3. Create manual backup

# To export data:
# Use Supabase Export feature or pg_dump
pg_dump -h db.xxx.supabase.co -U postgres -d postgres > backup.sql
```

---

## Troubleshooting

**Issue**: "Relation does not exist"
- Solution: Ensure all tables are created (run schema again)

**Issue**: "Unique violation"
- Solution: User already added or product already in favorites (normal behavior)

**Issue**: "Foreign key violation"
- Solution: Referenced product/user must exist first

**Issue**: Slow queries
- Solution: Make sure indexes are created (check idx_* queries above)

---

For more information, see:
- 📖 SETUP_GUIDE.md - Step by step setup
- 📖 ASTRA_README.md - Full API reference
- 🌐 Supabase Docs: https://supabase.com/docs/guides/database
