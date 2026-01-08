import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { GraduationCap, Bell, Calendar, Clock, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

export default function TutorSchedulePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [newSlot, setNewSlot] = useState({
    date: '',
    startTime: '',
    endTime: '',
    subject: '',
  });

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
  };

  const handleAddSlot = () => {
    toast.success('Time slot added successfully!');
    setShowAddSlotModal(false);
    setNewSlot({ date: '', startTime: '', endTime: '', subject: '' });
  };

  if (!user) {
    return null;
  }

  const timeSlots = [
    { id: 1, date: '2026-01-10', startTime: '14:00', endTime: '15:00', subject: 'Calculus I', booked: false },
    { id: 2, date: '2026-01-10', startTime: '15:00', endTime: '16:00', subject: 'Physics', booked: true },
    { id: 3, date: '2026-01-11', startTime: '10:00', endTime: '11:00', subject: 'Chemistry', booked: false },
  ];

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
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-gray-900">My Schedule</h1>
          <button
            onClick={() => setShowAddSlotModal(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Time Slot
          </button>
        </div>

        {/* Calendar View */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-xl text-gray-900 mb-4">Upcoming Availability</h2>
          <div className="space-y-4">
            {timeSlots.map((slot) => (
              <div
                key={slot.id}
                className={`flex items-center justify-between p-4 border rounded-lg ${
                  slot.booked
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <h3 className="text-gray-900 font-medium">{slot.subject}</h3>
                    <p className="text-sm text-gray-600">
                      {new Date(slot.date).toLocaleDateString()} • {slot.startTime} - {slot.endTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {slot.booked ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">Booked</span>
                  ) : (
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Available</span>
                  )}
                  <button className="text-red-500 hover:text-red-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
