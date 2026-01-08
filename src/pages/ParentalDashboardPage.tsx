import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { GraduationCap, Bell, Calendar, Video, Shield, AlertTriangle } from 'lucide-react';

export default function ParentalDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [childSessions, setChildSessions] = useState<any[]>([]);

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
            <div className="flex items-center gap-4">
              <Bell className="w-6 h-6 text-gray-600" />
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white">
                {user.name[0]}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <Shield className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-1">Parent Dashboard</h3>
            <p className="text-sm text-yellow-800">
              This dashboard allows you to monitor your child's activity, view session history, and access recordings.
            </p>
          </div>
        </div>

        <h1 className="text-3xl text-gray-900 mb-6">Child Activity Overview</h1>

        {/* Session History */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-xl text-gray-900 mb-4">Recent Sessions</h2>
          <div className="space-y-4">
            {childSessions.length > 0 ? (
              childSessions.map((session) => (
                <div key={session.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg text-gray-900">{session.subject}</h3>
                      <p className="text-sm text-gray-600">{new Date(session.date).toLocaleDateString()}</p>
                    </div>
                    <button className="text-blue-500 hover:text-blue-600 flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      View Recording
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No sessions yet</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
