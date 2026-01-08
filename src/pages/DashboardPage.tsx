import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from '../hooks/useAuth';
import { User, Notification } from '../types';
import { GraduationCap, Bell, Calendar, DollarSign, Star, Video, Users, HelpCircle, BookOpen, X, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [tutors, setTutors] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMode, setActiveMode] = useState<'student' | 'tutor'>(
    user?.role === 'tutor' ? 'tutor' : 'student'
  );
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'session-reminder',
      title: 'Session Starting Soon',
      message: 'Your Calculus session with Alex starts in 10 minutes',
      timestamp: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      sessionId: '1',
      read: false
    }
  ]);

  useEffect(() => {
    if (!user) return;
    loadData();
    const interval = setInterval(checkUpcomingSessions, 60000);
    return () => clearInterval(interval);
  }, [user?.id]);

  const loadData = async () => {
    if (!user) return;
    try {
      const tutorsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/tutors`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      if (tutorsRes.ok) {
        const tutorsData = await tutorsRes.json();
        setTutors(tutorsData.slice(0, 3));
      }

      const sessionsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/sessions/${user.id}`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      if (sessionsRes.ok) {
        const sessionsData = await sessionsRes.json();
        setSessions(sessionsData);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkUpcomingSessions = () => {
    const now = new Date();
    sessions.forEach(session => {
      const sessionTime = new Date(session.scheduledTime);
      const minutesUntil = (sessionTime.getTime() - now.getTime()) / (1000 * 60);
      
      if (minutesUntil > 0 && minutesUntil <= 5) {
        const existingNotification = notifications.find(n => n.sessionId === session.id);
        if (!existingNotification) {
          const newNotification: Notification = {
            id: `session-${session.id}`,
            type: 'session-reminder',
            title: 'Session Starting Soon!',
            message: `Your ${session.subject} session starts in ${Math.round(minutesUntil)} minutes`,
            timestamp: new Date().toISOString(),
            sessionId: session.id,
            read: false
          };
          setNotifications(prev => [newNotification, ...prev]);
          toast.info(`Session starts in ${Math.round(minutesUntil)} minutes!`);
        }
      }
    });
  };

  const canEnterMeeting = (sessionTime: string) => {
    const now = new Date();
    const session = new Date(sessionTime);
    const minutesUntil = (session.getTime() - now.getTime()) / (1000 * 60);
    return minutesUntil <= 5 && minutesUntil >= -60;
  };

  const getTimeUntilSession = (sessionTime: string) => {
    const now = new Date();
    const session = new Date(sessionTime);
    const minutesUntil = Math.round((session.getTime() - now.getTime()) / (1000 * 60));
    
    if (minutesUntil < 0) return 'In Progress';
    if (minutesUntil === 0) return 'Starting Now';
    if (minutesUntil < 60) return `in ${minutesUntil} min`;
    const hours = Math.floor(minutesUntil / 60);
    return `in ${hours}h ${minutesUntil % 60}m`;
  };

  const toggleMode = () => {
    if (user?.role !== 'tutor') {
      toast.error('You need to complete tutor onboarding to switch to tutor mode');
      return;
    }
    setActiveMode(prev => prev === 'student' ? 'tutor' : 'student');
    toast.success(`Switched to ${activeMode === 'student' ? 'tutor' : 'student'} mode`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const upcomingSessions = sessions.filter(s => new Date(s.scheduledTime) > new Date()).slice(0, 3);

  if (!user) {
    return null;
  }

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
              <button onClick={() => handleNavigate('dashboard')} className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
                🏠 Dashboard
              </button>
              <button onClick={() => handleNavigate('tutor-profile')} className="text-gray-600 hover:text-blue-500 flex items-center gap-2">
                🔍 Find Tutors
              </button>
              <button onClick={() => handleNavigate('session')} className="text-gray-600 hover:text-blue-500 flex items-center gap-2">
                📅 Sessions
              </button>
              <button onClick={() => handleNavigate('qa')} className="text-gray-600 hover:text-blue-500 flex items-center gap-2">
                ❓ Q&A
              </button>
              <button onClick={() => handleNavigate('notes')} className="text-gray-600 hover:text-blue-500 flex items-center gap-2">
                📝 Notes
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => handleNavigate('wallet')}
                className="bg-blue-500 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-blue-600 transition-colors"
              >
                💰 {user.credits}
              </button>
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative"
                >
                  <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-800" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)}>
                        <X className="w-5 h-5 text-gray-500" />
                      </button>
                    </div>
                    {notifications.length > 0 ? (
                      <div>
                        {notifications.map(notif => (
                          <div
                            key={notif.id}
                            onClick={() => markNotificationAsRead(notif.id)}
                            className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                              !notif.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 ${!notif.read ? 'bg-blue-500' : 'bg-gray-300'}`} />
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 mb-1">{notif.title}</h4>
                                <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                                {notif.sessionId && canEnterMeeting(notif.timestamp) && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleNavigate('session');
                                    }}
                                    className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                  >
                                    Enter Meeting Room
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                        <p>No notifications</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="relative group">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="hidden lg:block text-gray-900">{user.name}</span>
                  <span className="hidden lg:block">▼</span>
                </div>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                  <button onClick={() => handleNavigate('dashboard')} className="w-full text-left px-4 py-2 hover:bg-gray-50">
                    Profile
                  </button>
                  {user.role === 'tutor' && (
                    <>
                      <button onClick={() => handleNavigate('tutor-schedule')} className="w-full text-left px-4 py-2 hover:bg-gray-50">
                        My Schedule
                      </button>
                      <button onClick={() => handleNavigate('tutor-verification')} className="w-full text-left px-4 py-2 hover:bg-gray-50">
                        Verification
                      </button>
                    </>
                  )}
                  {user.age && user.age < 13 && (
                    <button onClick={() => handleNavigate('parent-dashboard')} className="w-full text-left px-4 py-2 hover:bg-gray-50">
                      Parent Dashboard
                    </button>
                  )}
                  <button onClick={signOut} className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600">
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner with Role Toggle */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Welcome back, {user.name}! 👋</h1>
              <p className="text-blue-50">
                {activeMode === 'student' ? 'Ready to continue your learning journey?' : 'Ready to help students succeed?'}
              </p>
            </div>
            <button
              onClick={toggleMode}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors px-6 py-3 rounded-lg flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Switch to {activeMode === 'student' ? 'Tutor' : 'Student'} Mode</span>
            </button>
          </div>
        </div>

        {/* Mode Indicator */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${activeMode === 'tutor' ? 'bg-green-500' : 'bg-blue-500'}`} />
              <span className="text-gray-900">
                Currently in <span className="font-semibold">{activeMode === 'tutor' ? 'Tutor' : 'Student'}</span> mode
              </span>
            </div>
            {activeMode === 'tutor' && (
              <span className="text-sm text-gray-600">You can accept tutoring requests and manage your sessions</span>
            )}
          </div>
        </div>

        {/* Upcoming Sessions */}
        {upcomingSessions.length > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-xl text-gray-900 mb-4">Upcoming Sessions</h2>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg text-gray-900 mb-2">{session.subject}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(session.scheduledTime).toLocaleDateString()} at {new Date(session.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className={canEnterMeeting(session.scheduledTime) ? 'text-green-600 font-semibold' : 'text-gray-600'}>
                            {getTimeUntilSession(session.scheduledTime)}
                          </span>
                        </div>
                      </div>
                    </div>
                    {canEnterMeeting(session.scheduledTime) ? (
                      <button
                        onClick={() => {
                          toast.success('Entering meeting room...');
                          setTimeout(() => handleNavigate('session'), 500);
                        }}
                        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2 animate-pulse"
                      >
                        <Video className="w-5 h-5" />
                        Enter Meeting Room
                      </button>
                    ) : (
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">Opens 5 min before</div>
                        <div className="text-sm text-gray-600">{session.duration} minutes</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
              <div className="text-3xl text-gray-900 mb-1">{sessions.length}</div>
              <div className="text-sm text-gray-500">Sessions Completed</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-3xl text-gray-900 mb-1">{user.credits}</div>
              <div className="text-sm text-gray-500">Credit Balance</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="bg-yellow-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
              <div className="text-3xl text-gray-900 mb-1">4.8</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-red-500" />
              </div>
              <div className="text-3xl text-gray-900 mb-1">{user.subjects?.length || 0}</div>
              <div className="text-sm text-gray-500">Verified Subjects</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Get Academic Help */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl text-gray-900 mb-6">Get Academic Help</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleNavigate('tutor-profile')}
                  className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Video className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">1:1 Tutoring</h3>
                  <p className="text-sm text-gray-600">Get personalized help from verified peer tutors</p>
                </button>

                <button
                  onClick={() => handleNavigate('session')}
                  className="border border-gray-200 rounded-xl p-6 hover:border-green-300 hover:bg-green-50 transition-colors text-left"
                >
                  <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">Group Sessions</h3>
                  <p className="text-sm text-gray-600">Join affordable group sessions</p>
                </button>

                <button
                  onClick={() => handleNavigate('qa')}
                  className="border border-gray-200 rounded-xl p-6 hover:border-yellow-300 hover:bg-yellow-50 transition-colors text-left"
                >
                  <div className="bg-yellow-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <HelpCircle className="w-6 h-6 text-yellow-500" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">Ask a Question</h3>
                  <p className="text-sm text-gray-600">Post questions and get answers</p>
                </button>

                <button
                  onClick={() => handleNavigate('notes')}
                  className="border border-gray-200 rounded-xl p-6 hover:border-red-300 hover:bg-red-50 transition-colors text-left"
                >
                  <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">Study Resources</h3>
                  <p className="text-sm text-gray-600">Access notes and study materials</p>
                </button>
              </div>
            </div>

            {/* Recommended Tutors */}
            {!loading && tutors.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl text-gray-900">Recommended Tutors</h2>
                  <button onClick={() => handleNavigate('tutor-profile')} className="text-blue-500 hover:text-blue-600 text-sm">
                    View All
                  </button>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {tutors.map((tutor) => (
                    <div key={tutor.id} className="border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xl mx-auto mb-3">
                        {tutor.name[0]}
                      </div>
                      <h3 className="text-gray-900 mb-1">{tutor.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{tutor.subjects[0]}</p>
                      <div className="flex items-center justify-center gap-1 text-sm text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{tutor.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Learning Streak */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg text-gray-900 mb-4">Learning Streak</h2>
              <div className="text-center mb-4">
                <div className="text-5xl text-blue-500 mb-2">7</div>
                <div className="text-sm text-gray-600">days in a row</div>
              </div>
              <div className="flex justify-center gap-2">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                      {day}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
