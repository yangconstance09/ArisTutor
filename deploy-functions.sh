#!/bin/bash

# Deploy Edge Functions to Supabase
# Make sure you're logged in: supabase login

echo "🚀 Deploying Edge Functions to Supabase..."
echo ""

PROJECT_REF="ldaqeniugiyvtyiphmih"

# Deploy create-payment-intent
echo "📦 Deploying create-payment-intent..."
supabase functions deploy create-payment-intent --project-ref $PROJECT_REF

if [ $? -eq 0 ]; then
    echo "✅ create-payment-intent deployed successfully!"
else
    echo "❌ Failed to deploy create-payment-intent"
    exit 1
fi

echo ""

# Deploy confirm-credit-purchase
echo "📦 Deploying confirm-credit-purchase..."
supabase functions deploy confirm-credit-purchase --project-ref $PROJECT_REF

if [ $? -eq 0 ]; then
    echo "✅ confirm-credit-purchase deployed successfully!"
else
    echo "❌ Failed to deploy confirm-credit-purchase"
    exit 1
fi

echo ""

# Deploy transfer-credits
echo "📦 Deploying transfer-credits..."
supabase functions deploy transfer-credits --project-ref $PROJECT_REF

if [ $? -eq 0 ]; then
    echo "✅ transfer-credits deployed successfully!"
else
    echo "❌ Failed to deploy transfer-credits"
    exit 1
fi

echo ""
echo "🎉 All Edge Functions deployed successfully!"
echo ""
echo "⚠️  Don't forget to configure secrets in Supabase Dashboard:"
echo "    https://supabase.com/dashboard/project/$PROJECT_REF/settings/functions"
echo ""
echo "    Add secret: STRIPE_SECRET_KEY"
echo "    Value: sk_test_51SnBgeBRrmkKVaayOfA49fp1mM0OhcRJ8yNoatjs2kZM77mdyCjjEneRjIOOGxNy1S5keXPDHxPNG4Ld4DFLKNOd00GHSvLVva"
