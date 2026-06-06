# Astra App - Complete Setup Guide

## Quick Start (5 minutes)

### Step 1: Setup Supabase Database

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up and create a new project
   - Note your **Project URL** and **Anon Key**

2. **Create Database Schema**
   - In Supabase, go to **SQL Editor**
   - Click **New Query**
   - Copy all content from `/server/supabase-schema.sql`
   - Paste into SQL Editor and click **Run**
   - ✅ All tables created with indexes

### Step 2: Configure Environment

1. **Update Server `.env`**
   ```bash
   cd server
   cat > .env << EOF
   PORT=8080
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   EOF
   ```

2. **Get Your Credentials**
   - In Supabase dashboard, click **Project Settings**
   - Go to **API** tab
   - Copy **Project URL** (paste as SUPABASE_URL)
   - Copy **anon** key (paste as SUPABASE_ANON_KEY)

### Step 3: Seed Demo Data

```bash
cd server

# Install dependencies (if not done)
pnpm install

# Run seed script to add sample products and landing pages
node seed-data.js

# Output should show:
# ✨ Data seeding completed successfully!
# 📊 Database Summary:
#    - Products: 8
#    - Landing Sections: 3
```

### Step 4: Start Application

```bash
# Terminal 1 - Start Backend Server
cd server
pnpm dev

# Should show: "Server running on port 8080"

# Terminal 2 - Start Frontend App
cd client
pnpm dev

# Should show: "Local: http://localhost:5173"
```

### Step 5: Access the App

- **Home Page**: http://localhost:5173
- **Store Page**: http://localhost:5173/store
- **Admin Dashboard**: http://localhost:5173/admin
- **Backend API**: http://localhost:8080/api/health

---

## Detailed Setup Instructions

### Prerequisites
- Node.js 16+ installed
- pnpm installed (`npm install -g pnpm`)
- Supabase account (free tier available)

### Project Structure
```
astra/
├── client/                # React frontend
│   ├── src/
│   │   ├── pages/        # React pages
│   │   ├── services/     # API client (api.js)
│   │   └── constants/    # Image imports
│   └── package.json
│
├── server/               # Express backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── configs/      # Supabase config
│   │   └── index.js      # Express app
│   ├── .env             # Environment variables
│   ├── seed-data.js     # Demo data script
│   └── supabase-schema.sql  # Database schema
│
└── ASTRA_README.md      # Full documentation
```

### Environment Variables Explained

**Server (`server/.env`)**
```
PORT=8080                    # Server port
SUPABASE_URL=...            # Your Supabase project URL
SUPABASE_ANON_KEY=...       # Supabase anon key
RAZORPAY_KEY_ID=optional    # For payment (optional)
RAZORPAY_KEY_SECRET=optional # For payment (optional)
```

**Client (optional `client/.env`)**
```
REACT_APP_API_URL=http://localhost:8080
```

---

## Database Schema Summary

### Key Tables

**products** (Main product table)
- All categories: shoes, clothes, accessories
- Fields: name, price, description, category, image_url, brand, color, size, stock_quantity, rating, reviews_count

**user_profiles**
- Email, name, avatar, is_admin flag
- Used for authentication

**landing_pages**
- Customizable sections: hero, featured, sale, etc.
- Each section has: title, description, image, colors, buttons
- Display order for ordering sections

**favorites** (Wishlist)
- Links users to products

**orders** & **order_items**
- Order history and details

**cloth_data** & **shoe_data**
- Category-specific details

---

## API Endpoints Quick Reference

### Products
```
GET  /api/products              # Get all products
GET  /api/products?category=shoe # Filter by category
POST /api/products              # Create product (admin)
PUT  /api/products/:id          # Update product
DELETE /api/products/:id        # Delete product
```

### Landing Pages
```
GET  /api/landing               # Get all sections
POST /api/landing               # Create section
PUT  /api/landing/:id           # Update section
DELETE /api/landing/:id         # Delete section
```

### Other APIs
- `/api/auth/*` - User authentication
- `/api/favorites/*` - Wishlist
- `/api/orders/*` - Orders
- `/api/payment/*` - Payments

---

## Admin Dashboard Guide

### Access
- URL: http://localhost:5173/admin
- Currently unrestricted (add auth in production)

### Features

**1. Product Management**
- ✅ View all products
- ✅ Add new products (with image URL)
- ✅ Delete products
- ⚠️ Edit feature coming soon

**2. Landing Page Editor**
- ✅ Create custom sections
- ✅ Customize colors and text
- ✅ Upload images
- ✅ Create call-to-action buttons
- ✅ Set display order

---

## Troubleshooting

### Issue: "Cannot connect to Supabase"
**Solution:**
1. Check SUPABASE_URL is correct (should be `https://...`)
2. Verify SUPABASE_ANON_KEY is not empty
3. Ensure Supabase project is active (check dashboard)
4. Check server logs for exact error message

### Issue: "Products not loading"
**Solution:**
1. Verify seed-data.js ran successfully
2. Check Supabase SQL editor - products table should have 8 rows
3. Check browser console for API errors
4. Verify /api/health returns status: "ok"

### Issue: "API request failed" in browser
**Solution:**
1. Check backend is running on port 8080
2. Verify REACT_APP_API_URL points to correct server
3. Check browser console Network tab for failed requests
4. Ensure CORS is enabled (it is by default in Express)

### Issue: Seed script shows "No package.json found"
**Solution:**
```bash
cd server  # Navigate to server directory first
pnpm install  # Install dependencies
node seed-data.js  # Run seed
```

### Issue: "Landing page sections not showing"
**Solution:**
1. Run seed script: `node seed-data.js`
2. Check Supabase landing_pages table has data
3. Verify is_active = true for sections
4. Refresh browser and check Network tab for /api/landing

---

## Testing Checklist

- [ ] Server starts without errors on port 8080
- [ ] Frontend loads on http://localhost:5173
- [ ] /api/health returns OK
- [ ] 8 sample products visible in database
- [ ] Home page displays hero section or landing sections
- [ ] Store page shows product grid
- [ ] Admin dashboard loads at /admin
- [ ] Can add new product in admin dashboard
- [ ] Can create landing page section in admin dashboard

---

## Production Deployment

### Before Deploying

1. **Add Authentication**
   ```javascript
   // Add this to admin pages
   if (!user.is_admin) navigate('/');
   ```

2. **Add Password Hashing**
   - Use bcrypt for user passwords
   - Current implementation is demo-only

3. **Use Production Database**
   - Don't use anon key in backend
   - Use service role key instead

4. **Environment Variables**
   - Store in your hosting platform (Vercel, Railway, etc.)
   - Never commit .env files

5. **CORS Configuration**
   - Update to your production domain
   - Remove localhost from allowed origins

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Deploy both frontend and backend
```

---

## Next Steps

1. ✅ Seed demo data
2. ✅ Test all pages work
3. 📝 Customize landing pages in admin
4. 🎨 Update colors and branding
5. 📦 Add your products
6. 🔐 Add password hashing and auth checks
7. 🚀 Deploy to production

---

## Support & Documentation

- **Full API Reference**: See `/ASTRA_README.md`
- **Supabase Docs**: https://supabase.com/docs
- **Express.js Docs**: https://expressjs.com
- **React Docs**: https://react.dev
- **Chakra UI Docs**: https://chakra-ui.com

---

**Happy coding! 🚀 Welcome to Astra!**
