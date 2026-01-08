import { supabase } from '@/utils/supabase/client';
import { CreditTransaction } from '@/types';

export const creditService = {
  /**
   * Get user credit balance
   */
  async getBalance(userId: string) {
    const { data, error } = await supabase
      .from('credits')
      .select('balance, total_earned, total_spent')
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  /**
   * Get transaction history
   */
  async getTransactions(userId: string, limit = 50): Promise<CreditTransaction[]> {
    const { data, error } = await supabase
      .from('credit_transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    
    return (data || []).map(tx => ({
      id: tx.id,
      userId: tx.user_id,
      amount: tx.amount,
      type: tx.transaction_type,
      description: tx.description || '',
      createdAt: tx.created_at,
      status: tx.status
    }));
  },

  /**
   * Create Stripe payment intent
   */
  async createPaymentIntent(packageId: string) {
    // 🧪 Dev mode: Use mock data when Edge Functions are not deployed
    if (import.meta.env.DEV) {
      console.warn('⚠️ Dev mode: Using mock payment data');
      // Simulate successful payment intent
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            clientSecret: 'mock_client_secret_' + Date.now(),
            paymentIntentId: 'mock_pi_' + Date.now(),
          });
        }, 500);
      });
    }

    const { data, error } = await supabase.functions.invoke('create-payment-intent', {
      body: { packageId },
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Confirm payment and add credits
   */
  async confirmPurchase(paymentIntentId: string) {
    const { data, error } = await supabase.functions.invoke('confirm-credit-purchase', {
      body: { paymentIntentId },
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Transfer credits (for session payments, etc.)
   */
  async transferCredits(fromUserId: string, toUserId: string, amount: number, description: string, relatedEntityType?: string, relatedEntityId?: string) {
    const { data, error } = await supabase.functions.invoke('transfer-credits', {
      body: {
        fromUserId,
        toUserId,
        amount,
        description,
        relatedEntityType,
        relatedEntityId
      },
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Hold credits (for session bookings, etc.)
   */
  async holdCredits(userId: string, amount: number, relatedEntityType: string, relatedEntityId: string) {
    const { data, error } = await supabase.functions.invoke('hold-credits', {
      body: {
        userId,
        amount,
        relatedEntityType,
        relatedEntityId
      },
    });
    
    if (error) throw error;
    return data;
  },

  /**
   * Release held credits
   */
  async releaseHeldCredits(transactionId: string) {
    const { data, error } = await supabase.functions.invoke('release-held-credits', {
      body: { transactionId },
    });
    
    if (error) throw error;
    return data;
  }
};
