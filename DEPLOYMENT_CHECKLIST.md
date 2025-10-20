# 📋 Netlify Deployment Checklist

Use this checklist to ensure smooth deployment.

---

## Pre-Deployment (Local Testing)

- [ ] Frontend runs locally (`npm run dev`)
- [ ] Backend runs locally (`cd backend && npm start`)
- [ ] Database is seeded with data (`cd backend && npm run seed`)
- [ ] All features work:
  - [ ] Companies display correctly
  - [ ] Search functionality works
  - [ ] Filters work (industry, location)
  - [ ] Pagination works
  - [ ] Sorting works
  - [ ] Card and table views work
- [ ] Production build works (`npm run build && npm run preview`)
- [ ] No console errors in browser (F12)

---

## MongoDB Atlas Setup

- [ ] Created MongoDB Atlas account
- [ ] Created free tier cluster (M0 Sandbox)
- [ ] Created database user with password
- [ ] Added IP address (0.0.0.0/0 for testing)
- [ ] Copied connection string
- [ ] Replaced `<password>` in connection string
- [ ] Added database name to connection string
- [ ] Connection string format: `mongodb+srv://user:pass@cluster.mongodb.net/companies_directory`

---

## Backend Deployment (Render/Railway)

- [ ] Created new GitHub repository for backend
- [ ] Pushed backend code to GitHub
- [ ] Created Render account (or Railway)
- [ ] Created new Web Service
- [ ] Connected GitHub repository
- [ ] Set build command: `npm install`
- [ ] Set start command: `node server.js`
- [ ] Added environment variables:
  - [ ] `MONGODB_URI` (MongoDB Atlas connection string)
  - [ ] `DB_NAME` = `companies_directory`
  - [ ] `PORT` = `5001`
  - [ ] `NODE_ENV` = `production`
- [ ] Deployment successful
- [ ] Copied backend URL (e.g., https://yourapp.onrender.com)
- [ ] Backend health check works: `https://yourapp.onrender.com/api/health`
- [ ] Seeded production database:
  - [ ] Via Render Shell: `node seed.js`
  - [ ] Or created seed endpoint
- [ ] API returns companies: `https://yourapp.onrender.com/api/companies`

---

## Frontend Deployment (Netlify)

- [ ] Updated `.env` with production backend URL:
  ```
  VITE_API_BASE_URL=https://yourapp.onrender.com/api
  ```
- [ ] Tested build locally: `npm run build`
- [ ] Preview works: `npm run preview`
- [ ] Committed changes to GitHub
- [ ] Created Netlify account
- [ ] Created new site from Git
- [ ] Connected GitHub repository
- [ ] Set build settings:
  - [ ] Build command: `npm run build`
  - [ ] Publish directory: `dist`
- [ ] Added environment variable in Netlify:
  - [ ] Key: `VITE_API_BASE_URL`
  - [ ] Value: `https://yourapp.onrender.com/api`
- [ ] Deployment successful
- [ ] Site is live

---

## Post-Deployment Testing

- [ ] Visited Netlify URL
- [ ] No console errors (F12)
- [ ] Companies load correctly
- [ ] Search works
- [ ] Industry filter works
- [ ] Location filter works
- [ ] Sorting works (name, year, employees)
- [ ] Pagination works
- [ ] Card view works
- [ ] Table view works
- [ ] Stats display correctly
- [ ] All links work
- [ ] Responsive design works (test on mobile)

---

## Performance Check

- [ ] First load time acceptable (<5 seconds)
- [ ] Backend responds within reasonable time
  - ⚠️ Note: Render free tier may take 30+ seconds on first request after sleep
- [ ] Images/icons load correctly
- [ ] No broken links
- [ ] Lighthouse score checked (optional)

---

## CORS Verification

- [ ] No CORS errors in console
- [ ] API requests succeed
- [ ] If CORS issues exist:
  - [ ] Updated backend `server.js` CORS settings
  - [ ] Added Netlify domain to allowed origins
  - [ ] Redeployed backend

---

## Domain Setup (Optional)

- [ ] Custom domain purchased
- [ ] DNS configured in Netlify
- [ ] SSL certificate active
- [ ] Updated API URL if using subdomain

---

## Documentation

- [ ] README.md updated with live URLs
- [ ] Environment variables documented
- [ ] Deployment process documented
- [ ] Known issues documented (if any)

---

## Backup Plan

- [ ] Exported MongoDB data (mongodump)
- [ ] GitHub repositories backed up
- [ ] Environment variables saved securely
- [ ] Deployment configuration saved

---

## Monitoring Setup (Optional)

- [ ] Uptime monitoring configured (e.g., UptimeRobot)
- [ ] Error tracking setup (e.g., Sentry)
- [ ] Analytics added (e.g., Google Analytics)

---

## Final Steps

- [ ] Shared live URL with team/client
- [ ] Updated project documentation
- [ ] Celebration! 🎉

---

## Quick Reference

**Frontend URL:** `https://your-site.netlify.app`
**Backend URL:** `https://your-backend.onrender.com`
**Backend API:** `https://your-backend.onrender.com/api`

---

## Emergency Rollback

If something goes wrong:

1. **Netlify:** Site Settings → Deploys → Previous deploy → Publish
2. **Render:** Previous deployments → Redeploy
3. **Database:** Restore from backup

---

## Support Resources

- Netlify Docs: https://docs.netlify.com/
- Render Docs: https://render.com/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- This project's DEPLOYMENT.md for detailed instructions

---

**Last Updated:** {{ date }}
**Deployment Status:** {{ status }}
