import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { creditService } from '../services/api/credits';
import { CreditPurchaseModal } from '../components/CreditPurchaseModal';
import { GraduationCap, Bell, TrendingUp, TrendingDown, Plus, Download } from 'lucide-react';
import type { CreditTransaction } from '../types';

export default function WalletPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(true);

  // Load transaction history
  useEffect(() => {
    if (user?.id) {
      loadTransactions();
    }
  }, [user?.id]);

  const loadTransactions = async () => {
    if (!user?.id) return;
    
    try {
      setIsLoadingTransactions(true);
      const data = await creditService.getTransactions(user.id);
      setTransactions(data);
    } catch (error) {
      console.error('Failed to load transactions:', error);
      // 🧪 Dev mode: Use mock data
      if (import.meta.env.DEV) {
        console.warn('⚠️ Using mock transaction data');
        setTransactions([]);
      }
    } finally {
      setIsLoadingTransactions(false);
    }
  };

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
  };

  const handlePurchaseSuccess = () => {
    // Refresh transaction history
    loadTransactions();
    // Can add success notification
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('dashboard')}>
              <GraduationCap className="w-8 h-8 text-blue-500" />
              <span className="text-xl">
                <span className="font-semibold text-gray-900">Aris</span>
                <span className="text-cyan-400">Tutor</span>
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => handleNavigate('dashboard')} className="text-gray-600 hover:text-blue-500">🏠 Dashboard</button>
              <button onClick={() => handleNavigate('tutor-profile')} className="text-gray-600 hover:text-blue-500">🔍 Find Tutors</button>
              <button onClick={() => handleNavigate('session')} className="text-gray-600 hover:text-blue-500">📅 Sessions</button>
              <button onClick={() => handleNavigate('qa')} className="text-gray-600 hover:text-blue-500">❓ Q&A</button>
              <button onClick={() => handleNavigate('notes')} className="text-gray-600 hover:text-blue-500">📝 Notes</button>
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => handleNavigate('wallet')} className="bg-blue-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
                💰 {user.credits}
              </button>
              <Bell className="w-6 h-6 text-gray-600" />
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white">
                {user.name[0]}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl text-gray-900 mb-6">Credit Wallet</h1>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl p-8 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-50 mb-2">Current Balance</p>
              <h2 className="text-5xl font-bold mb-2">{user.credits}</h2>
              <p className="text-blue-50">credits</p>
            </div>
            <button
              onClick={() => setShowPurchaseModal(true)}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors px-6 py-3 rounded-lg flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Purchase Credits</span>
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-gray-900">Transaction History</h2>
            <button className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>

          {isLoadingTransactions ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No transactions yet</p>
              <button
                onClick={() => setShowPurchaseModal(true)}
                className="mt-4 text-blue-500 hover:text-blue-600 font-medium"
              >
                Purchase your first credits
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'earn' || transaction.type === 'purchase'
                        ? 'bg-green-100'
                        : 'bg-red-100'
                    }`}>
                      {transaction.type === 'earn' || transaction.type === 'purchase' ? (
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-medium">{transaction.description}</h3>
                      <p className="text-sm text-gray-500">
                        {formatDate(transaction.createdAt)} at {formatTime(transaction.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className={`text-lg font-semibold ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <CreditPurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        onSuccess={handlePurchaseSuccess}
      />
    </div>
  );
}
