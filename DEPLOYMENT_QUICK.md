# 🚀 Quick Deployment Guide

## Overview

Your app has **2 parts** that need separate deployment:

- **Frontend** (React/Vite) → Netlify ✅
- **Backend** (Node.js/Express/MongoDB) → Render or Railway ✅

---

## 📝 Quick Steps

### 1. Setup MongoDB Atlas (5 minutes)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Create database user (username + password)
4. Add Network Access (0.0.0.0/0 - allow all)
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/companies_directory
   ```

### 2. Deploy Backend to Render (10 minutes)

**Push backend to GitHub:**

```bash
cd backend
git init
git add .
git commit -m "Backend deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/backend-repo.git
git push -u origin main
```

**Deploy on Render:**

1. https://render.com → Sign up
2. New + → Web Service
3. Connect GitHub repo
4. Settings:
   - Build: `npm install`
   - Start: `node server.js`
   - Add Environment Variables:
     - `MONGODB_URI` = your MongoDB connection string
     - `DB_NAME` = `companies_directory`
5. Deploy!
6. **Copy your backend URL** (e.g., https://yourapp.onrender.com)

**Seed database:**

```bash
# In Render Shell (or create a seed endpoint)
node seed.js
```

### 3. Deploy Frontend to Netlify (5 minutes)

**Update .env with backend URL:**

```env
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

**Push to GitHub:**

```bash
cd ..  # Go to frontend root
git add .
git commit -m "Frontend deployment"
git push
```

**Deploy on Netlify:**

1. https://netlify.com → Sign up
2. Add new site → Import from Git
3. Choose your repository
4. Settings:
   - Build: `npm run build`
   - Publish: `dist`
   - Add Environment Variable:
     - `VITE_API_BASE_URL` = `https://your-backend.onrender.com/api`
5. Deploy!

### 4. Done! 🎉

Visit your Netlify URL and test the app!

---

## ⚠️ Important Notes

1. **Render Free Tier Sleeps**: Backend sleeps after 15 min inactivity
   - First request may take 30+ seconds to wake up

2. **CORS**: Backend already has CORS enabled (`cors()`)

3. **Environment Variables**:
   - Set in Netlify dashboard (not in .env file)
   - Set in Render dashboard

4. **Database**: MongoDB Atlas free tier = 512MB storage

---

## 🐛 Common Issues

**"Cannot connect to backend"**

- Check Render logs
- Verify MongoDB connection string
- Check environment variables

**"CORS error"**

- Ensure backend CORS allows your Netlify domain

**"No companies showing"**

- Run seed script on production database
- Check browser console for errors

---

## 📚 Full Details

See `DEPLOYMENT.md` for complete step-by-step instructions.

---

## 💰 Cost: $0/month (All Free!)

- Netlify Free Tier
- Render Free Tier
- MongoDB Atlas Free Tier
