# Deployment Guide

This guide explains how to deploy the Companies Directory application with the frontend on Netlify and backend on Render.

## 📋 Prerequisites

- GitHub account
- Netlify account (free tier)
- Render account (free tier)
- MongoDB Atlas account (free tier) - for production database

---

## Part 1: Setup MongoDB Atlas (Production Database)

### Step 1: Create MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Click **"Create"** to create a new cluster
4. Choose **"FREE"** tier (M0 Sandbox)
5. Select your preferred region (closest to your users)
6. Name your cluster (e.g., "companies-directory")
7. Click **"Create Cluster"**

### Step 2: Setup Database Access

1. In the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Create username and password (save these!)
5. Set privileges to **"Read and write to any database"**
6. Click **"Add User"**

### Step 3: Setup Network Access

1. In the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, restrict to specific IPs
4. Click **"Confirm"**

### Step 4: Get Connection String

1. Click **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://username:<password>@cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name after `.net/`:
   ```
   mongodb+srv://username:password@cluster.xxxxx.mongodb.net/companies_directory?retryWrites=true&w=majority
   ```

---

## Part 2: Deploy Backend to Render

### Step 1: Push Backend to GitHub

1. Create a new GitHub repository (e.g., "companies-directory-backend")
2. Push only the `backend` folder contents:

```bash
cd backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/companies-directory-backend.git
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [Render](https://render.com/)
2. Sign up or log in
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repository
5. Configure the service:
   - **Name:** `companies-directory-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** `Free`

6. Click **"Advanced"** and add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `DB_NAME`: `companies_directory`
   - `PORT`: `5001` (Render will override this, but good to set)
   - `NODE_ENV`: `production`

7. Click **"Create Web Service"**

8. Wait for deployment (2-5 minutes)

9. **Copy your backend URL** (looks like):
   ```
   https://companies-directory-backend.onrender.com
   ```

### Step 3: Seed Production Database

After deployment, open the Render Shell or use the URL:

```bash
# In Render Shell
node seed.js
```

Or trigger it via API endpoint if you create one.

---

## Part 3: Deploy Frontend to Netlify

### Step 1: Update Frontend Environment Variable

1. Update `.env` file with your production backend URL:

```env
VITE_API_BASE_URL=https://companies-directory-backend.onrender.com/api
```

### Step 2: Test Build Locally

```bash
cd ..  # Go back to frontend root
npm run build
npm run preview
```

Check if everything works at `http://localhost:4173`

### Step 3: Push to GitHub

1. Create a new GitHub repository (e.g., "companies-directory-frontend")
2. Push your code:

```bash
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/companies-directory-frontend.git
git push -u origin main
```

### Step 4: Deploy on Netlify

#### Option A: Netlify UI

1. Go to [Netlify](https://netlify.com/)
2. Sign up or log in
3. Click **"Add new site"** → **"Import an existing project"**
4. Choose **"GitHub"**
5. Select your frontend repository
6. Configure build settings:
   - **Branch:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
7. Click **"Show advanced"** → **"New variable"**
8. Add environment variable:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://companies-directory-backend.onrender.com/api`
9. Click **"Deploy site"**

#### Option B: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Step 5: Get Your Live URL

After deployment, you'll get a URL like:

```
https://your-site-name.netlify.app
```

You can customize this in Site Settings → Domain Management.

---

## 🔧 Important Configuration

### CORS Configuration (Backend)

Make sure your backend `server.js` allows your Netlify domain. Update the CORS settings:

```javascript
app.use(
  cors({
    origin: ["http://localhost:5173", "https://your-site-name.netlify.app"],
    credentials: true,
  })
);
```

Or for development, keep it open:

```javascript
app.use(cors());
```

---

## 🧪 Testing Deployment

1. Visit your Netlify URL
2. Check browser console for errors (F12)
3. Test all features:
   - ✅ Companies load
   - ✅ Search works
   - ✅ Filters work
   - ✅ Pagination works
   - ✅ Sorting works

---

## 🐛 Troubleshooting

### Issue: "Companies not loading"

**Solution:**

1. Check browser console for API errors
2. Verify backend is running on Render
3. Check environment variables in Netlify
4. Verify MongoDB connection in Render logs

### Issue: "CORS errors"

**Solution:**

1. Update backend CORS configuration
2. Redeploy backend on Render

### Issue: "API timeout"

**Solution:**

- Render free tier sleeps after inactivity
- First request may take 30+ seconds
- Consider keeping backend awake with a ping service

### Issue: "Build fails on Netlify"

**Solution:**

1. Check build logs in Netlify
2. Verify all dependencies are in package.json
3. Run `npm run build` locally to test

---

## 💰 Cost Breakdown (All FREE!)

| Service       | Plan       | Cost     |
| ------------- | ---------- | -------- |
| Netlify       | Free tier  | $0/month |
| Render        | Free tier  | $0/month |
| MongoDB Atlas | M0 Sandbox | $0/month |

**Total: $0/month** 🎉

**Free tier limits:**

- Netlify: 100GB bandwidth, 300 build minutes
- Render: 750 hours/month (sleeps after inactivity)
- MongoDB: 512MB storage, shared RAM

---

## 🚀 Optional: Custom Domain

### On Netlify:

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Follow DNS configuration instructions

### On Render:

1. Go to service Settings → Custom Domains
2. Add your backend subdomain (e.g., api.yourdomain.com)

---

## 📝 Environment Variables Summary

### Backend (Render)

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/companies_directory
DB_NAME=companies_directory
PORT=5001
NODE_ENV=production
```

### Frontend (Netlify)

```env
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

---

## 🔄 Continuous Deployment

Both Netlify and Render support automatic deployments:

- Push to `main` branch → Auto-deploy
- Pull requests → Deploy preview
- Rollback support

---

## 📚 Additional Resources

- [Netlify Docs](https://docs.netlify.com/)
- [Render Docs](https://render.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

## ✅ Post-Deployment Checklist

- [ ] Backend deployed and running on Render
- [ ] Frontend deployed on Netlify
- [ ] MongoDB Atlas cluster created and configured
- [ ] Database seeded with sample data
- [ ] Environment variables set correctly
- [ ] CORS configured properly
- [ ] All features tested on live site
- [ ] Custom domain configured (optional)

---

**Need help?** Check the logs:

- **Render:** Dashboard → Your service → Logs
- **Netlify:** Site Dashboard → Deploys → Deploy log
- **Browser:** F12 → Console tab
