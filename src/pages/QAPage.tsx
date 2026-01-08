import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from '../hooks/useAuth';
import { GraduationCap, Bell, Plus, MessageCircle, TrendingUp, CheckCircle } from 'lucide-react';
import { POPULAR_SUBJECTS } from '../constants/subjects';

export default function QAPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAskModal, setShowAskModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [newQuestion, setNewQuestion] = useState({ title: '', content: '', subject: '', bounty: 0 });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/qa/questions`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      if (response.ok) {
        const data = await response.json();
        setQuestions(data);
      }
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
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
              <button onClick={() => handleNavigate('qa')} className="text-blue-500">❓ Q&A</button>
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
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-gray-900">Q&A Forum</h1>
          <button
            onClick={() => setShowAskModal(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Ask a Question
          </button>
        </div>

        {/* Subject Filter */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSubject('All')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedSubject === 'All'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {POPULAR_SUBJECTS.slice(0, 8).map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedSubject === subject
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl text-gray-900 mb-2">{question.title}</h3>
                    <p className="text-gray-600 mb-4">{question.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{question.subject}</span>
                      <span>{new Date(question.createdAt).toLocaleDateString()}</span>
                      {question.bounty > 0 && (
                        <span className="text-yellow-600 font-semibold">💰 {question.bounty} credits</span>
                      )}
                    </div>
                  </div>
                  {question.acceptedAnswerId && (
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{question.answerCount || 0} answers</span>
                    <span>{question.viewCount || 0} views</span>
                  </div>
                  <button className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    View Answers
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
