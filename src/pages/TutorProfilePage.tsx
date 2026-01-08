import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from '../hooks/useAuth';
import { GraduationCap, Bell, Star, CheckCircle, Clock, DollarSign, Calendar } from 'lucide-react';
import { POPULAR_SUBJECTS } from '../constants/subjects';
import { toast } from 'sonner';

export default function TutorProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tutors, setTutors] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    scheduledTime: '',
    duration: 60,
  });

  useEffect(() => {
    loadTutors();
  }, [selectedSubject]);

  const loadTutors = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/tutors`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      if (response.ok) {
        const data = await response.json();
        setTutors(data);
      }
    } catch (error) {
      console.error('Error loading tutors:', error);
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
              <button onClick={() => handleNavigate('tutor-profile')} className="text-blue-500">🔍 Find Tutors</button>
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
        <h1 className="text-3xl text-gray-900 mb-6">Find Tutors</h1>

        {/* Subject Filter */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-lg text-gray-900 mb-4">Filter by Subject</h2>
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

        {/* Tutors List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutors.map((tutor) => (
              <div key={tutor.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-lg">
                      {tutor.name[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{tutor.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{tutor.rating}</span>
                      </div>
                    </div>
                  </div>
                  {tutor.verified && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Subjects:</p>
                  <div className="flex flex-wrap gap-1">
                    {tutor.subjects?.slice(0, 3).map((subject: string) => (
                      <span key={subject} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-gray-600">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {tutor.totalSessions || 0} sessions
                  </div>
                  <div className="text-lg font-semibold text-gray-900">
                    <DollarSign className="w-4 h-4 inline mr-1" />
                    {tutor.pricePerHour || 15} credits/hr
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedTutor(tutor);
                    setShowBookingModal(true);
                  }}
                  className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Book Session
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
