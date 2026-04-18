# 🚀 Shahmco Global — Deployment Guide

## **STEP 1: Create GitHub Repository**

### Option A: GitHub Desktop (Easy)
1. Open **GitHub Desktop**
2. Click **File** → **Add Local Repository**
3. Select folder: `C:\Users\pc\Downloads\abi clause 2 f`
4. Click **Publish Repository**
5. Name: `shahmco-global`
6. Description: `Corporate Advisory & Software Solutions Website`
7. Make it **Private** (optional)
8. Click **Publish**

### Option B: GitHub Web (Manual)
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `shahmco-global`
3. Click **Create repository**
4. Copy the `git remote add origin` command from GitHub
5. Paste in terminal:
```bash
cd "c:\Users\pc\Downloads\abi clause 2 f"
git remote add origin https://github.com/YOUR_USERNAME/shahmco-global.git
git branch -M main
git push -u origin main
```

---

## **STEP 2: Deploy to Vercel**

### Option A: Vercel CLI (Recommended)
```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project
cd "c:\Users\pc\Downloads\abi clause 2 f"

# Deploy
vercel
```
Then follow the prompts:
- **Link to existing project?** → `No`
- **Project name:** `shahmco-global`
- **Framework:** `Vite`
- **Output directory:** `dist`

### Option B: Vercel Dashboard (Easiest)
1. Go to [vercel.com](https://vercel.com)
2. Click **New Project**
3. Select **Import Git Repository**
4. Choose your GitHub repo: `shahmco-global`
5. Click **Import**
6. Under **Environment Variables**, add:
   - `RESEND_API_KEY` = `RESEND_API_KEY_REDACTED`
7. Click **Deploy**

---

## **STEP 3: Add Environment Variable to Vercel**

After deployment, go to **Vercel Dashboard** → Your Project → **Settings** → **Environment Variables**

Add:
```
Name: RESEND_API_KEY
Value: RESEND_API_KEY_REDACTED
```

Click **Add**

---

## **STEP 4: Test Email Sending**

1. Your site is live at: `https://shahmco-global.vercel.app`
2. Go to **Contact** page
3. Fill out form with test email
4. Click **Submit Enquiry**
5. Should see **"Sent!"** toast notification
6. Check `info@shahmco.com` inbox for the email

---

## **🔄 Update Website After Changes**

After you make changes:

```bash
# 1. Add changes
git add -A

# 2. Commit with message
git commit -m "Update: describe your changes here"

# 3. Push to GitHub
git push

# 4. Vercel auto-deploys! (check vercel.com/deployments)
```

**Vercel automatically redeploys when you push to GitHub** ✅

---

## **📋 Quick Checklist**

- [ ] GitHub repository created
- [ ] Vercel connected to GitHub
- [ ] RESEND_API_KEY added to Vercel
- [ ] Site deployed and live
- [ ] Email sending tested
- [ ] Domain configured (optional)

---

## **❓ Issues?**

### Email not sending?
- Check Vercel logs: **Vercel Dashboard** → **Deployments** → **Logs**
- Verify RESEND_API_KEY in Vercel Settings

### Site shows "not found"?
- Wait 2-3 minutes for deployment
- Refresh browser (Ctrl+Shift+R)
- Check Vercel Dashboard for build errors

### Git command not found?
- Install Git: [git-scm.com](https://git-scm.com)

---

## **Your Deployment Links**

- 🌐 **Live Site:** `https://shahmco-global.vercel.app`
- 📦 **GitHub:** `https://github.com/YOUR_USERNAME/shahmco-global`
- ⚙️ **Vercel Dashboard:** `https://vercel.com/dashboard`
- 📧 **Resend API Key:** `RESEND_API_KEY_REDACTED`

---

**Done! Your website is now live and auto-updating with every git push!** 🎉
