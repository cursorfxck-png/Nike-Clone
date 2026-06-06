# Astra Quick Reference Card

## ⚡ Quick Setup (Copy & Paste)

### 1. Environment Variables
```bash
# server/.env
PORT=8080
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-key-here
```

### 2. Start Application
```bash
# Terminal 1
cd server && pnpm install && pnpm dev

# Terminal 2  
cd client && pnpm dev

# Open: http://localhost:5173
```

### 3. Add Demo Data
```bash
cd server
node seed-data.js
```

---

## 📍 Important URLs

| URL | Purpose |
|-----|---------|
| http://localhost:5173 | Frontend home |
| http://localhost:5173/store | All products |
| http://localhost:5173/admin | Admin dashboard |
| http://localhost:8080/api/health | API health check |

---

## 🔌 Quick API Tests

### Get All Products
```bash
curl http://localhost:8080/api/products
```

### Create Product
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test Product",
    "price":999,
    "category":"shoe",
    "description":"Test",
    "stock_quantity":10
  }'
```

### Get Landing Sections
```bash
curl http://localhost:8080/api/landing
```

---

## 📊 Database Tables (Quick Lookup)

```
products          → All products
cloth_data        → Cloth details
shoe_data         → Shoe details
user_profiles     → Users
landing_pages     → Landing sections
favorites         → Wishlist
orders            → Orders
order_items       → Order details
```

---

## 🎛️ Admin Dashboard

**Access:** http://localhost:5173/admin

### Add Product
1. Fill "Product Name" field
2. Enter price
3. Select category (shoe/cloth/accessory)
4. Click "Create Product"

### Add Landing Section
1. Enter section name (e.g., "hero")
2. Add title and description
3. Choose colors
4. Click "Create Section"

---

## 🔧 File Locations

| File | Purpose |
|------|---------|
| `server/.env` | Server config |
| `server/seed-data.js` | Demo data |
| `server/supabase-schema.sql` | Database schema |
| `client/src/services/api.js` | API client |
| `client/src/pages/admin/AdminDashboard.jsx` | Admin panel |
| `client/public/astra-logo.webp` | Brand logo |

---

## 🐛 Troubleshooting Quick Fixes

### API Not Responding
```bash
# Check server is running
curl http://localhost:8080/api/health

# If fails, restart server:
# Kill: Ctrl+C in terminal 1
# Restart: cd server && pnpm dev
```

### Database Connection Error
```bash
# Verify credentials in server/.env
# Check SUPABASE_URL is full URL (https://...)
# Check SUPABASE_ANON_KEY is not empty
```

### No Products Showing
```bash
# Seed demo data:
cd server
node seed-data.js
```

### Admin Dashboard Blank
```bash
# Check browser console for errors (F12)
# Verify backend is running on :8080
# Try hard refresh: Ctrl+Shift+R
```

---

## 📚 Documentation Map

```
Start Here
    ↓
README_ASTRA.md (overview)
    ↓
SETUP_GUIDE.md (detailed setup)
    ↓
ASTRA_README.md (full reference)
    ↓
SQL_SCHEMA_REFERENCE.md (database)
    ↓
IMPLEMENTATION_SUMMARY.md (what changed)
```

---

## 🚀 Common Commands

```bash
# Navigate to server
cd server

# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Seed demo data
node seed-data.js

# Navigate to client
cd client

# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build
```

---

## 💾 Environment Variables Reference

### Server (server/.env)
```
PORT                - Server port (default: 8080)
SUPABASE_URL        - Your Supabase project URL
SUPABASE_ANON_KEY   - Your Supabase anon key
RAZORPAY_KEY_ID     - Optional: Razorpay key
RAZORPAY_KEY_SECRET - Optional: Razorpay secret
```

### Client (client/.env - optional)
```
REACT_APP_API_URL   - Backend URL (default: localhost:8080)
```

---

## 🔑 Getting Supabase Credentials

1. Go to https://supabase.com
2. Log in or sign up (free)
3. Create a new project
4. Wait for project to initialize
5. Go to **Project Settings** → **API**
6. Copy:
   - **Project URL** → SUPABASE_URL
   - **anon (public)** key → SUPABASE_ANON_KEY
7. Done! ✅

---

## 📱 Pages Available

| Page | URL | Features |
|------|-----|----------|
| Home | `/` | Landing with customizable sections |
| Store | `/store` | All products |
| Admin | `/admin` | Manage products & landing |
| Favorites | `/favourite` | Wishlist |
| Cart | `/cart` | Shopping cart |
| Checkout | `/checkout` | Payment |
| Orders | `/orders` | Order history |
| Auth | `/auth` | Login/Signup |

---

## ✅ Setup Verification

After setup, run these commands to verify:

```bash
# Check server health
curl http://localhost:8080/api/health
# Expected: {"status":"ok","message":"Astra API is running"}

# Check products
curl http://localhost:8080/api/products | head -20
# Should show product data in JSON

# Check landing pages
curl http://localhost:8080/api/landing
# Should show landing sections
```

---

## 🎯 Typical Workflow

### First Time Setup
1. Create Supabase project
2. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env
3. Run: `node seed-data.js`
4. Start: `pnpm dev` (both terminals)
5. Open: http://localhost:5173
6. ✅ Done!

### Add a Product
1. Open: http://localhost:5173/admin
2. Fill product form
3. Click "Create Product"
4. Refresh store page to see it

### Customize Landing Page
1. Open: http://localhost:5173/admin
2. Switch to "Landing Page Editor" tab
3. Fill section details
4. Click "Create Section"
5. Go to home page to see it

---

## 🔐 Security Reminders

- ✅ Never commit .env files
- ✅ Use environment variables for secrets
- ✅ In production, add admin role checks
- ✅ Hash passwords with bcrypt
- ✅ Use JWT for authentication
- ✅ Enable Supabase RLS policies

---

## 📞 Need Help?

Check documentation in this order:
1. **QUICK_REFERENCE.md** (this file)
2. **SETUP_GUIDE.md** (step by step)
3. **ASTRA_README.md** (full reference)
4. **Supabase docs**: https://supabase.com/docs

---

**Last Updated: 2026-06-06**

For complete information, see README_ASTRA.md
