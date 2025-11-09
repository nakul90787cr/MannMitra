# 🚀 Vercel Deployment Guide

## Step-by-Step Deployment with Vercel Postgres

### Prerequisites
- GitHub account
- Vercel account (free tier works!)
- Your MannMitra project pushed to GitHub

---

## 📋 Deployment Steps

### 1. Install Vercel Postgres Package

```bash
cd MannMitra/site
npm install @vercel/postgres
```

### 2. Push Code to GitHub

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 3. Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd MannMitra/site
vercel
```

#### Option B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Select `MannMitra/site` as the root directory
5. Click "Deploy"

### 4. Add Vercel Postgres Database

1. Go to your project dashboard on Vercel
2. Click on "Storage" tab
3. Click "Create Database"
4. Select "Postgres"
5. Choose a name (e.g., "mannmitra-db")
6. Select region (closest to your users)
7. Click "Create"

**Vercel will automatically add these environment variables:**
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_USER`
- `POSTGRES_HOST`
- `POSTGRES_PASSWORD`
- `POSTGRES_DATABASE`

### 5. Add Other Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add:

```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=https://your-app.vercel.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 6. Initialize Database

After deployment, visit:
```
https://your-app.vercel.app/api/setup
```

This will:
- ✅ Create all database tables
- ✅ Seed 12 products
- ✅ Set up indexes

You should see:
```json
{
  "success": true,
  "message": "Database initialized and products seeded successfully!"
}
```

### 7. Redeploy (if needed)

```bash
vercel --prod
```

---

## 🔧 Configuration Files

### vercel.json (Optional - for custom config)

Create `MannMitra/site/vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["bom1"]
}
```

### .env.local (Local Development)

Keep this file for local development:

```env
# Database (use JSON files locally)
# No POSTGRES_URL needed locally

# Auth
NEXTAUTH_SECRET=your-local-secret
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

## 🔄 Migration Strategy

### Current Setup (JSON Files)
Your app currently uses JSON files in `/data` directory. This works great for development!

### Production Setup (Vercel Postgres)
For production, we'll use Vercel Postgres for:
- ✅ Better performance
- ✅ Scalability
- ✅ Reliability
- ✅ Automatic backups

### Hybrid Approach (Recommended)

The app will automatically detect the environment:

```typescript
// In lib/database.ts
const isProduction = process.env.POSTGRES_URL !== undefined;

if (isProduction) {
  // Use Vercel Postgres
} else {
  // Use JSON files (current implementation)
}
```

---

## 📊 Database Schema

### Tables Created:
- `users` - User accounts
- `journal_entries` - Journal entries
- `mood_entries` - Mood tracking
- `bookings` - Counseling sessions
- `chat_messages` - AI chat history
- `products` - Merchandise (seeded)
- `orders` - Product orders
- `order_items` - Order line items
- `user_progress` - Activity tracking
- `rewards` - Reward points

### Indexes for Performance:
- User-based queries optimized
- Fast lookups on all tables

---

## 🎯 Post-Deployment Checklist

### ✅ Verify Deployment
- [ ] Visit your Vercel URL
- [ ] Test login/signup
- [ ] Create a journal entry
- [ ] Track a mood
- [ ] Browse merchandise
- [ ] Check dashboard stats

### ✅ Database Setup
- [ ] Run `/api/setup` endpoint
- [ ] Verify products are seeded
- [ ] Test data persistence

### ✅ Environment Variables
- [ ] NEXTAUTH_SECRET set
- [ ] NEXTAUTH_URL set to production URL
- [ ] Google OAuth credentials set
- [ ] Postgres connection string auto-added

### ✅ Performance
- [ ] Check page load times
- [ ] Test API response times
- [ ] Verify images load correctly

---

## 🔍 Monitoring & Debugging

### View Logs
```bash
vercel logs
```

### View Database
1. Go to Vercel Dashboard
2. Click "Storage" → Your Postgres database
3. Click "Data" tab to view tables
4. Use SQL editor to run queries

### Common Issues

#### Issue: Database not initialized
**Solution:** Visit `/api/setup` endpoint

#### Issue: Environment variables not working
**Solution:** Redeploy after adding env vars

#### Issue: Images not loading
**Solution:** Check Unsplash URLs are accessible

#### Issue: Authentication failing
**Solution:** Update NEXTAUTH_URL to production URL

---

## 💰 Pricing

### Vercel Free Tier Includes:
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Preview deployments
- ✅ Analytics

### Vercel Postgres Free Tier:
- ✅ 256 MB storage
- ✅ 60 hours compute/month
- ✅ Automatic backups
- ✅ Connection pooling

**Perfect for your MannMitra app!** 🎉

---

## 🚀 Alternative Databases (If Needed)

### Option 1: Vercel Postgres (Recommended) ✅
- **Pros:** Native integration, easy setup, serverless
- **Cons:** Limited free tier storage
- **Best for:** Production deployment

### Option 2: Supabase
- **Pros:** More generous free tier, real-time features
- **Cons:** Requires separate setup
- **Setup:** [supabase.com](https://supabase.com)

### Option 3: PlanetScale
- **Pros:** MySQL, generous free tier
- **Cons:** Different SQL syntax
- **Setup:** [planetscale.com](https://planetscale.com)

### Option 4: MongoDB Atlas
- **Pros:** NoSQL, flexible schema
- **Cons:** Requires schema redesign
- **Setup:** [mongodb.com/atlas](https://mongodb.com/atlas)

---

## 📝 Quick Commands

```bash
# Install dependencies
npm install @vercel/postgres

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# View environment variables
vercel env ls

# Add environment variable
vercel env add NEXTAUTH_SECRET
```

---

## 🎓 Next Steps After Deployment

1. **Custom Domain** (Optional)
   - Add your domain in Vercel settings
   - Update NEXTAUTH_URL

2. **Analytics** (Optional)
   - Enable Vercel Analytics
   - Track user behavior

3. **Monitoring** (Optional)
   - Set up error tracking (Sentry)
   - Monitor performance

4. **Backups** (Automatic)
   - Vercel Postgres auto-backs up
   - Export data periodically

---

## 🆘 Support

### Vercel Documentation
- [Vercel Postgres Docs](https://vercel.com/docs/storage/vercel-postgres)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

### Need Help?
- Vercel Discord: [vercel.com/discord](https://vercel.com/discord)
- Vercel Support: [vercel.com/support](https://vercel.com/support)

---

## ✅ Deployment Checklist

- [ ] Install `@vercel/postgres`
- [ ] Push code to GitHub
- [ ] Create Vercel project
- [ ] Add Postgres database
- [ ] Set environment variables
- [ ] Deploy to production
- [ ] Run `/api/setup` endpoint
- [ ] Test all features
- [ ] Monitor logs
- [ ] Celebrate! 🎉

---

**Your MannMitra app is ready for production!** 🚀

**Estimated deployment time:** 15-20 minutes
