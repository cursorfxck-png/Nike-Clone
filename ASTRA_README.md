# Astra - Modern E-Commerce Platform

A high-performance e-commerce platform built with React, Express.js, and Supabase. Replace Nike with Astra branding with complete product management, landing page customization, and user-friendly shopping experience.

## 🚀 Features

### Core Features
- ✨ Unified product store with all categories (Shoes, Clothes, Accessories)
- 🏠 Customizable landing page sections via admin dashboard
- 🛍️ Product CRUD operations (Create, Read, Update, Delete)
- ❤️ Favorites/Wishlist management
- 🛒 Shopping cart and checkout
- 📦 Order management and tracking
- 💳 Razorpay payment integration
- 👤 User authentication and profiles
- 🎨 Dark/Light mode support

### Admin Features
- 📊 Admin Dashboard at `/admin`
- 🏷️ Add/Edit/Delete products
- 🖼️ Customize landing page sections with colors, images, and text
- 📈 Manage product inventory

## 🗄️ Database Schema (Supabase PostgreSQL)

### Tables Overview

```sql
-- Products (unified for all categories)
- id (UUID, Primary Key)
- name (VARCHAR)
- price (DECIMAL)
- description (TEXT)
- category (shoe | cloth | accessory)
- image_url (VARCHAR)
- brand, color, size
- stock_quantity (INTEGER)
- rating, reviews_count
- created_at, updated_at

-- Cloth Details
- product_id (FK to products)
- material, fit_type, gender
- care_instructions

-- Shoe Details
- product_id (FK to products)
- shoe_type, sole_material, cushioning_type, gender

-- User Profiles
- id (UUID)
- email (UNIQUE), name
- avatar_url, is_admin (BOOLEAN)
- created_at, updated_at

-- Landing Pages (for customization)
- section_name (hero, featured, collections, etc.)
- title, description, image_url
- background_color, text_color
- button_text, button_link
- display_order, is_active

-- Favorites/Wishlist
- user_id (FK)
- product_id (FK)
- created_at

-- Orders
- id, user_id, total_amount
- status (pending | completed | cancelled)
- created_at, updated_at

-- Order Items
- order_id, product_id
- quantity, price
- created_at
```

## 📋 Setup Instructions

### 1. Supabase Configuration

1. Go to [Supabase](https://supabase.com) and create a new project
2. Copy your project URL and anon key
3. Run the SQL schema from `server/supabase-schema.sql` in the Supabase SQL editor
4. Update `.env` files with credentials

### 2. Server Setup

```bash
cd server
pnpm install

# Update .env with:
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
PORT=8080
```

### 3. Client Setup

```bash
cd client
pnpm install

# Add .env if needed for API endpoint
REACT_APP_API_URL=http://localhost:8080
```

### 4. Run Application

```bash
# Terminal 1 - Start server
cd server
pnpm dev

# Terminal 2 - Start client
cd client
pnpm dev
```

Access the app at `http://localhost:5173` (or your Vite port)

## 📁 Project Structure

```
astra/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── home/       (Landing page with customizable sections)
│   │   │   ├── products/   (Store/Products page)
│   │   │   ├── admin/      (Admin dashboard)
│   │   │   ├── auth/       (Authentication)
│   │   │   ├── cart/       (Shopping cart)
│   │   │   ├── checkout/   (Payment checkout)
│   │   │   └── navbar/     (Navigation - Home, Store only)
│   │   ├── components/     (Reusable components)
│   │   ├── services/       (API client - api.js)
│   │   ├── redux/          (State management)
│   │   └── constants/      (images.js with Astra logo)
│   └── public/
│       └── astra-logo.webp (Astra brand logo)
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── products.js      (GET, POST, PUT, DELETE)
│   │   │   ├── landingPage.js   (Landing sections CRUD)
│   │   │   ├── favorites.js     (Wishlist management)
│   │   │   ├── orders.js        (Order management)
│   │   │   ├── auth.js          (User authentication)
│   │   │   └── payment.js       (Payment processing)
│   │   ├── configs/
│   │   │   └── supabase.js      (Supabase client)
│   │   └── index.js             (Express app setup)
│   ├── .env                     (Supabase credentials)
│   └── supabase-schema.sql      (Database schema)
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Landing Pages
- `GET /api/landing` - Get all landing sections
- `GET /api/landing/section/:name` - Get specific section
- `POST /api/landing` - Create section (admin)
- `PUT /api/landing/:id` - Update section (admin)
- `DELETE /api/landing/:id` - Delete section (admin)

### Favorites
- `GET /api/favorites/:userId` - Get user favorites
- `POST /api/favorites` - Add to favorites
- `DELETE /api/favorites/:userId/:productId` - Remove from favorites

### Orders
- `GET /api/orders/:userId` - Get user orders
- `GET /api/orders/order/:orderId` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders/:orderId` - Update order status

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/:userId` - Get user profile
- `PUT /api/auth/:userId` - Update profile

### Payment
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify-payment` - Verify payment

## 🎨 Branding Changes

### Logo
- Old: Nike logo → New: Astra logo (`/astra-logo.webp`)
- Used in: Navbar, payment pages, constants/images.js

### Navigation
- Removed: Men, Women, Kids category pages
- Added: Single "Store" page showing all products
- Simplified navbar with: Home, Store

### Customization
- Admin can create custom landing page sections
- Each section has customizable:
  - Title, description
  - Background color, text color
  - Image URL
  - Button text and link
  - Display order

## 🔐 Admin Access

Access the admin dashboard at `/admin` (currently no auth restriction for demo)

**In production, add role-based access control:**
```javascript
// Check user.is_admin before allowing access
if (!user.is_admin) {
    navigate('/');
}
```

## 📦 Data Sample Script

```javascript
// To populate initial data, use the admin dashboard or API

const sampleProducts = [
    {
        name: "Air Max Elite",
        price: 8999,
        category: "shoe",
        brand: "Astra",
        color: "Black",
        size: "10",
        description: "Premium running shoes with advanced cushioning",
        image_url: "https://...",
        stock_quantity: 50
    },
    // ... more products
];

// POST to /api/products with each product
```

## 🚀 Performance Optimizations

1. **Database Indexes** - Created on frequently queried fields:
   - category, brand (products)
   - product_id (cloth_data, shoe_data, favorites)
   - user_id (favorites, orders)

2. **Lazy Loading** - Products loaded on demand

3. **Image Optimization** - Using external URLs with CDN

4. **Caching** - Consider adding Redis for session/cart data

## 📝 Environment Variables

### Server (.env)
```
PORT=8080
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
RAZORPAY_KEY_ID=optional
RAZORPAY_KEY_SECRET=optional
```

### Client (optional .env)
```
REACT_APP_API_URL=http://localhost:8080
```

## 🔧 Troubleshooting

### API Connection Issues
- Check server is running on port 8080
- Verify SUPABASE_URL and SUPABASE_ANON_KEY in server/.env
- Check CORS is enabled in Express

### Products Not Loading
- Verify Supabase schema is created
- Check products table has data
- Review browser console for API errors

### Payment Issues
- Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET if not set
- Verify test keys are being used in development

## 📚 Technologies Used

- **Frontend**: React 18, Redux, Chakra UI, React Router
- **Backend**: Express.js, Node.js
- **Database**: Supabase (PostgreSQL)
- **Payment**: Razorpay
- **Styling**: Chakra UI Components
- **Icons**: React Icons

## 📄 License

MIT License - Feel free to use this project as a template

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Happy selling with Astra!** 🚀
