# 🌐 Deploy ArisTutor to Production (aristutor.ca)

## Quick Start Guide

### Prerequisites
- ✅ Domain: `aristutor.ca` (already purchased)
- ✅ GitHub account
- ✅ Vercel account (free)

---

## Step 1: Initialize Git Repository

```bash
cd /Users/constanceyang/Documents/ArisTutor

# Initialize Git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - ArisTutor MVP"

# Create GitHub repository (do this on github.com first)
# Then add remote:
git remote add origin https://github.com/YOUR_USERNAME/aristutor.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd /Users/constanceyang/Documents/ArisTutor
vercel --prod
```

### Option B: Using Vercel Dashboard

1. Go to: https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click "Deploy"

---

## Step 3: Configure Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

```
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkYXFlbml1Z2l5dnR5aXBobWloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczNjQxNTEsImV4cCI6MjA4Mjk0MDE1MX0.wESlIzX8Omnpg2YL9taaFFv9ZUjSE0VT7o5wuwLPQ14
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SnBgeBRrmkKVaayTkDatO5kMQtuvAlzEZ2Fn56F8czmc8KKA0B8cIJmqxnCYLLMf6gKFL7SWAOVwvHMWSzFPmht00N9yd1hvz
VITE_APP_URL=https://aristutor.ca
```

**Important**: Set these for **Production**, **Preview**, and **Development** environments.

---

## Step 4: Configure Custom Domain

### In Vercel Dashboard:

1. Go to: Project Settings → Domains
2. Click "Add Domain"
3. Enter: `aristutor.ca`
4. Click "Add"
5. Vercel will show DNS configuration

### In GoDaddy DNS Settings:

Go to: https://godaddy.com → My Products → DNS

Add/Update these records:

```
Type: A
Name: @
Value: 76.76.21.21
TTL: 600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 600
```

**Or use Vercel's recommended DNS** (shown in Vercel Dashboard)

---

## Step 5: Wait for DNS Propagation

DNS changes can take 24-48 hours, but usually work within a few minutes.

Check DNS status:
```bash
# Check if DNS is configured
dig aristutor.ca
nslookup aristutor.ca
```

---

## Step 6: Verify Deployment

After DNS propagates:

1. Visit: https://aristutor.ca
2. Test all features:
   - User registration/login
   - Credit purchase (test mode)
   - File uploads
   - Password reset

---

## Step 7: Enable HTTPS

Vercel automatically provides SSL certificates via Let's Encrypt. No action needed!

---

## Troubleshooting

### Domain not working?

1. Check DNS configuration in GoDaddy
2. Wait 24-48 hours for propagation
3. Verify in Vercel Dashboard → Domains

### Build fails?

1. Check build logs in Vercel Dashboard
2. Ensure all environment variables are set
3. Verify `package.json` has correct build script

### Environment variables not working?

1. Redeploy after adding variables
2. Check variable names (must start with `VITE_`)
3. Ensure variables are set for correct environment

---

## Post-Deployment Checklist

- [ ] Domain configured and working
- [ ] HTTPS enabled (automatic)
- [ ] Environment variables configured
- [ ] Test user registration
- [ ] Test payment flow (test mode)
- [ ] Test file uploads
- [ ] Check mobile responsiveness
- [ ] Monitor error logs in Vercel Dashboard

---

## Quick Commands Reference

```bash
# Initialize Git
git init
git add .
git commit -m "Initial commit"

# Deploy to Vercel
vercel --prod

# View deployment logs
vercel logs

# Check domain status
vercel domains ls
```

---

## Cost Estimate

- **Vercel**: Free (Hobby plan)
- **Domain**: Already purchased
- **Total**: $0/month

---

**Your site will be live at: https://aristutor.ca** 🎉
