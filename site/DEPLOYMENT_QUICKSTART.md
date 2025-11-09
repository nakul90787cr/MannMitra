# 🚀 Quick Deployment Guide

## Deploy MannMitra to Vercel in 5 Minutes!

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
cd MannMitra/site
vercel
```

### Step 4: Add Postgres Database
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click "Storage" tab
4. Click "Create Database"
5. Select "Postgres"
6. Click "Create"

### Step 5: Set Environment Variables
In Vercel Dashboard → Settings → Environment Variables:

```env
NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
NEXTAUTH_URL=https://your-app.vercel.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Step 6: Initialize Database
Visit: `https://your-app.vercel.app/api/setup`

You should see:
```json
{
  "success": true,
  "message": "Database initialized and products seeded successfully!"
}
```

### Step 7: Test Your App! 🎉
- ✅ Login/Signup
- ✅ Create journal entry
- ✅ Track mood
- ✅ Browse merchandise
- ✅ View dashboard

---

## 📋 What You Need

### Before Deployment:
- [x] GitHub account
- [x] Vercel account (free)
- [x] Google OAuth credentials (optional)
- [x] Code pushed to GitHub

### After Deployment:
- [x] Vercel Postgres database
- [x] Environment variables set
- [x] Database initialized
- [x] Products seeded

---

## 🎯 Database Choice: Vercel Postgres

### Why Vercel Postgres?
✅ **Native Integration** - Works seamlessly with Vercel
✅ **Serverless** - Auto-scales with your traffic
✅ **Free Tier** - 256MB storage, 60 hours compute/month
✅ **Easy Setup** - One-click database creation
✅ **Automatic Backups** - Your data is safe
✅ **Connection Pooling** - Better performance

### Free Tier Limits:
- **Storage:** 256 MB (enough for ~10,000 users)
- **Compute:** 60 hours/month (plenty for development)
- **Bandwidth:** Unlimited
- **Backups:** Automatic

### When to Upgrade:
- More than 10,000 users
- Heavy traffic (>60 hours compute/month)
- Need more storage

---

## 🔄 Development vs Production

### Local Development (Current):
- Uses JSON files in `/data` directory
- Perfect for testing
- No database setup needed

### Production (Vercel):
- Uses Vercel Postgres
- Scalable and reliable
- Automatic backups

### Hybrid Approach:
The app automatically detects the environment:
- **Local:** Uses JSON files
- **Production:** Uses Postgres

---

## 📊 What Gets Deployed

### Frontend:
- ✅ All pages (Dashboard, Journal, Mood, etc.)
- ✅ Listener contact page
- ✅ Merchandise store
- ✅ Authentication (NextAuth)

### Backend:
- ✅ All API routes
- ✅ Database layer
- ✅ Reward points system
- ✅ Activity tracking

### Database:
- ✅ 9 tables created automatically
- ✅ 12 products seeded
- ✅ Indexes for performance

---

## 🎓 Post-Deployment

### Test Everything:
```bash
# Test journal
curl -X POST https://your-app.vercel.app/api/journal \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Testing"}'

# Test products
curl https://your-app.vercel.app/api/products
```

### Monitor:
```bash
# View logs
vercel logs

# View database
# Go to Vercel Dashboard → Storage → Your DB → Data
```

### Update:
```bash
# Make changes
git add .
git commit -m "Update"
git push

# Vercel auto-deploys on push!
```

---

## 🆘 Troubleshooting

### Database not working?
1. Check Postgres is created in Vercel
2. Run `/api/setup` endpoint
3. Check environment variables

### Authentication failing?
1. Update `NEXTAUTH_URL` to production URL
2. Add Google OAuth redirect URI
3. Redeploy

### Images not loading?
1. Check Unsplash URLs
2. Verify network connectivity
3. Check browser console

---

## 💡 Pro Tips

1. **Custom Domain:** Add in Vercel settings
2. **Analytics:** Enable Vercel Analytics
3. **Monitoring:** Set up error tracking
4. **Backups:** Export data periodically
5. **Performance:** Use Vercel Edge Functions

---

## ✅ Deployment Checklist

- [ ] Install Vercel CLI
- [ ] Login to Vercel
- [ ] Deploy with `vercel`
- [ ] Create Postgres database
- [ ] Set environment variables
- [ ] Run `/api/setup`
- [ ] Test all features
- [ ] Share your app! 🎉

---

## 🎉 You're Done!

Your MannMitra app is now live on Vercel with:
- ✅ Scalable Postgres database
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments
- ✅ Free hosting!

**Deployment Time:** ~5-10 minutes
**Cost:** $0 (Free tier)

---

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

**Need help?** Check `VERCEL_DEPLOYMENT.md` for detailed guide!
