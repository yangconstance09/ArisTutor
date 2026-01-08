import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const {
      fromUserId,
      toUserId,
      amount,
      description,
      relatedEntityType,
      relatedEntityId,
    } = await req.json();

    if (amount <= 0) {
      throw new Error('Amount must be positive');
    }

    // Check sender balance
    const { data: fromCredit, error: fromError } = await supabaseAdmin
      .from('credits')
      .select('balance')
      .eq('user_id', fromUserId)
      .single();

    if (fromError || !fromCredit) {
      throw new Error('Sender credit account not found');
    }

    if (fromCredit.balance < amount) {
      throw new Error('Insufficient credits');
    }

    // Deduct sender credits
    await supabaseAdmin
      .from('credits')
      .update({
        balance: fromCredit.balance - amount,
        total_spent: supabaseAdmin.rpc('increment', { x: amount }),
      })
      .eq('user_id', fromUserId);

    // Add receiver credits
    const { data: toCredit, error: toError } = await supabaseAdmin
      .from('credits')
      .select('balance')
      .eq('user_id', toUserId)
      .single();

    if (toError || !toCredit) {
      // Create credit account if receiver doesn't have one
      await supabaseAdmin.from('credits').insert({
        user_id: toUserId,
        balance: amount,
        total_earned: amount,
        total_spent: 0,
      });
    } else {
      await supabaseAdmin
        .from('credits')
        .update({
          balance: toCredit.balance + amount,
          total_earned: supabaseAdmin.rpc('increment', { x: amount }),
        })
        .eq('user_id', toUserId);
    }

    // Create transaction record (sender)
    await supabaseAdmin.from('credit_transactions').insert({
      user_id: fromUserId,
      amount: -amount,
      transaction_type: 'spend',
      related_entity_type: relatedEntityType,
      related_entity_id: relatedEntityId,
      status: 'completed',
      description: description || 'Credit transfer',
    });

    // Create transaction record (receiver)
    const { data: transaction, error: transactionError } = await supabaseAdmin
      .from('credit_transactions')
      .insert({
        user_id: toUserId,
        amount: amount,
        transaction_type: 'earn',
        related_entity_type: relatedEntityType,
        related_entity_id: relatedEntityId,
        status: 'completed',
        description: description || 'Credit received',
      })
      .select()
      .single();

    if (transactionError) {
      throw transactionError;
    }

    return new Response(
      JSON.stringify({
        success: true,
        transaction,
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
