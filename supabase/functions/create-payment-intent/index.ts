import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import Stripe from 'https://esm.sh/stripe@14.10.0?target=deno';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
  httpClient: Stripe.createFetchHttpClient(),
});

const creditPackages = [
  { id: '1', credits: 50, price: 9.99, bonus: 0 },
  { id: '2', credits: 100, price: 18.99, bonus: 5 },
  { id: '3', credits: 200, price: 34.99, bonus: 15 },
  { id: '4', credits: 500, price: 79.99, bonus: 50 },
];

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { packageId } = await req.json();

    // Find credit package
    const pkg = creditPackages.find(p => p.id === packageId);
    if (!pkg) {
      throw new Error('Invalid package ID');
    }

    // Create Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(pkg.price * 100), // Convert to cents
      currency: 'cad',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        packageId: pkg.id,
        credits: pkg.credits.toString(),
        bonus: pkg.bonus.toString(),
        totalCredits: (pkg.credits + pkg.bonus).toString(),
      },
    });

    return new Response(
      JSON.stringify({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
