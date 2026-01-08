import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { X, CreditCard, Check, Loader2 } from 'lucide-react';
import { creditService } from '@/services/api/credits';

// Initialize Stripe (using environment variables)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

interface CreditPackage {
  id: number;
  credits: number;
  price: number;
  bonus: number;
}

const creditPackages: CreditPackage[] = [
  { id: 1, credits: 50, price: 9.99, bonus: 0 },
  { id: 2, credits: 100, price: 18.99, bonus: 5 },
  { id: 3, credits: 200, price: 34.99, bonus: 15 },
  { id: 4, credits: 500, price: 79.99, bonus: 50 },
];

interface CreditPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

function CheckoutForm({ 
  selectedPackage, 
  onSuccess, 
  onCancel 
}: { 
  selectedPackage: CreditPackage; 
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/wallet?payment=success`,
        },
        redirect: 'if_required',
      });

      if (error) {
        setErrorMessage(error.message || 'Payment failed');
      } else {
        onSuccess();
      }
    } catch (err) {
      setErrorMessage('An unexpected error occurred');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-600">Package:</span>
          <span className="font-semibold text-gray-900">
            {selectedPackage.credits} Credits
            {selectedPackage.bonus > 0 && (
              <span className="text-green-600 text-sm ml-2">+{selectedPackage.bonus} Bonus</span>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Total:</span>
          <span className="text-2xl font-bold text-blue-600">${selectedPackage.price}</span>
        </div>
      </div>

      <div>
        <PaymentElement />
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {errorMessage}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          disabled={isProcessing}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!stripe || isProcessing}
          className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5" />
              Pay ${selectedPackage.price}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function CreditPurchaseModal({ isOpen, onClose, onSuccess }: CreditPurchaseModalProps) {
  const [selectedPackage, setSelectedPackage] = useState<CreditPackage | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePackageSelect = async (pkg: CreditPackage) => {
    setSelectedPackage(pkg);
    setIsLoading(true);
    setError(null);

    try {
      const data = await creditService.createPaymentIntent(pkg.id.toString());
      setClientSecret(data.clientSecret);
    } catch (err) {
      console.error('Failed to create payment intent:', err);
      setError('Failed to initialize payment. Please try again.');
      setSelectedPackage(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    setSelectedPackage(null);
    setClientSecret(null);
    onSuccess();
    onClose();
  };

  const handleMockPayment = () => {
    // 🧪 Dev mode: Simulate successful payment
    console.log('✅ Mock payment successful:', selectedPackage);
    handlePaymentSuccess();
  };

  const handleBack = () => {
    setSelectedPackage(null);
    setClientSecret(null);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900">
            {selectedPackage ? 'Complete Purchase' : 'Purchase Credits'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

          <div className="p-6">
            {/* 🧪 Dev mode notice */}
            {import.meta.env.DEV && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-yellow-800">
                  <strong>⚠️ Dev Mode</strong>: Edge Functions not deployed. Payment will be simulated and no actual charges will occur.
                </p>
              </div>
            )}

            {!selectedPackage ? (
            <>
              <p className="text-gray-600 mb-6">
                Choose a credit package to continue learning and helping others
              </p>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {creditPackages.map((pkg) => {
                  const totalCredits = pkg.credits + pkg.bonus;
                  const pricePerCredit = (pkg.price / totalCredits).toFixed(3);
                  const isPopular = pkg.id === 2;
                  const isBestValue = pkg.id === 4;

                  return (
                    <button
                      key={pkg.id}
                      onClick={() => handlePackageSelect(pkg)}
                      disabled={isLoading}
                      className={`relative border-2 rounded-xl p-6 text-left transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                        isPopular
                          ? 'border-blue-500 bg-blue-50'
                          : isBestValue
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      {isPopular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          Most Popular
                        </div>
                      )}
                      {isBestValue && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          Best Value
                        </div>
                      )}

                      <div className="text-center mb-4">
                        <div className="text-4xl font-bold text-gray-900 mb-1">
                          {pkg.credits}
                        </div>
                        {pkg.bonus > 0 && (
                          <div className="text-green-600 font-semibold flex items-center justify-center gap-1">
                            <Check className="w-4 h-4" />
                            +{pkg.bonus} Bonus Credits
                          </div>
                        )}
                      </div>

                      <div className="text-center mb-4">
                        <div className="text-3xl font-bold text-blue-600">
                          ${pkg.price}
                        </div>
                        <div className="text-sm text-gray-500">
                          ${pricePerCredit} per credit
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-3 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-green-500" />
                          <span>{totalCredits} total credits</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-green-500" />
                          <span>No expiration</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-green-500" />
                          <span>Instant delivery</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">💡 What can you do with credits?</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Book tutoring sessions with verified tutors</li>
                  <li>• Purchase study notes and resources</li>
                  <li>• Set bounties for quick Q&A answers</li>
                  <li>• Join group study sessions</li>
                </ul>
              </div>
            </>
          ) : clientSecret ? (
            import.meta.env.DEV && clientSecret.startsWith('mock_') ? (
              // 🧪 Dev mode: Show mock payment button
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Package:</span>
                    <span className="font-semibold text-gray-900">
                      {selectedPackage.credits} Credits
                      {selectedPackage.bonus > 0 && (
                        <span className="text-green-600 text-sm ml-2">+{selectedPackage.bonus} Bonus</span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">${selectedPackage.price}</span>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800 mb-2">
                    🧪 <strong>Test Mode</strong>: This is a mock payment and no actual charges will occur.
                  </p>
                  <p className="text-xs text-yellow-700">
                    To enable real payments, deploy Edge Functions to Supabase.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleMockPayment}
                    className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
                  >
                    ✅ Simulate Payment Success
                  </button>
                </div>
              </div>
            ) : (
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm
                  selectedPackage={selectedPackage}
                  onSuccess={handlePaymentSuccess}
                  onCancel={handleBack}
                />
              </Elements>
            )
          ) : (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
