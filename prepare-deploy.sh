#!/bin/bash

# Prepare ArisTutor for deployment
# This script initializes Git and prepares the project

echo "🚀 Preparing ArisTutor for deployment..."
echo ""

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Check if .env.local exists
if [ -f ".env.local" ]; then
    echo "⚠️  .env.local found - make sure to add environment variables to Vercel!"
    echo "   Variables needed:"
    echo "   - VITE_SUPABASE_URL"
    echo "   - VITE_SUPABASE_ANON_KEY"
    echo "   - VITE_STRIPE_PUBLISHABLE_KEY"
    echo "   - VITE_APP_URL"
else
    echo "⚠️  .env.local not found - create it before deploying"
fi

echo ""
echo "📝 Next steps:"
echo ""
echo "1. Create GitHub repository:"
echo "   - Go to https://github.com/new"
echo "   - Name: aristutor"
echo "   - Create repository"
echo ""
echo "2. Push to GitHub:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/aristutor.git"
echo "   git add ."
echo "   git commit -m 'Initial commit'"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Deploy to Vercel:"
echo "   - Go to https://vercel.com/new"
echo "   - Import GitHub repository"
echo "   - Configure environment variables"
echo "   - Deploy!"
echo ""
echo "4. Configure domain:"
echo "   - Add aristutor.ca in Vercel Dashboard"
echo "   - Update DNS in GoDaddy"
echo ""
echo "📖 See DEPLOY-TO-PRODUCTION.md for detailed instructions"
