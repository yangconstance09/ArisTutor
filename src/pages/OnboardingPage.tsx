import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from '../hooks/useAuth';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { SUBJECT_CATEGORIES, POPULAR_SUBJECTS } from '../constants/subjects';

export default function OnboardingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    role: '',
    age: '',
    grade: '',
    subjects: [] as string[],
    interests: '',
    availableTimes: [] as string[],
    hourlyRate: 15,
    parentEmail: '',
  });
  const [loading, setLoading] = useState(false);

  const [showAllSubjects, setShowAllSubjects] = useState(false);
  const subjectOptions = showAllSubjects 
    ? Object.entries(SUBJECT_CATEGORIES) 
    : [['Popular Subjects', POPULAR_SUBJECTS]];

  const timeSlots = [
    'Weekday Mornings', 'Weekday Afternoons', 'Weekday Evenings',
    'Weekend Mornings', 'Weekend Afternoons', 'Weekend Evenings'
  ];

  const handleSubjectToggle = (subject: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleTimeToggle = (time: string) => {
    setFormData(prev => ({
      ...prev,
      availableTimes: prev.availableTimes.includes(time)
        ? prev.availableTimes.filter(t => t !== time)
        : [...prev.availableTimes, time]
    }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/user/${user.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            ...formData,
            onboardingComplete: true,
            age: parseInt(formData.age)
          })
        }
      );

      if (response.ok) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Onboarding error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-400 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <GraduationCap className="w-10 h-10 text-blue-500" />
            <span className="text-2xl">
              <span className="font-semibold text-gray-900">Aris</span>
              <span className="text-cyan-400">Tutor</span>
            </span>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Step {step} of 3</span>
              <span className="text-sm text-gray-600">{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl text-gray-900 mb-6">Let's get started!</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">I want to be a:</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setFormData({ ...formData, role: 'student' })}
                      className={`p-4 border-2 rounded-lg transition-colors ${
                        formData.role === 'student'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="text-4xl mb-2">🎓</div>
                      <div className="font-semibold">Student</div>
                      <div className="text-sm text-gray-600">Get help from tutors</div>
                    </button>
                    <button
                      onClick={() => setFormData({ ...formData, role: 'tutor' })}
                      className={`p-4 border-2 rounded-lg transition-colors ${
                        formData.role === 'tutor'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="text-4xl mb-2">👨‍🏫</div>
                      <div className="font-semibold">Tutor</div>
                      <div className="text-sm text-gray-600">Help others & earn credits</div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your age"
                      min="10"
                      max="100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Grade Level</label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select grade</option>
                      <option value="middle">Middle School</option>
                      <option value="high">High School</option>
                      <option value="college">College</option>
                      <option value="graduate">Graduate</option>
                    </select>
                  </div>
                </div>

                {parseInt(formData.age) < 13 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700 mb-2">
                      For users under 13, we require parental consent to ensure a safe learning environment.
                    </p>
                    <input
                      type="email"
                      value={formData.parentEmail}
                      onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Parent/Guardian email"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Subjects */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl text-gray-900 mb-2">
                {formData.role === 'tutor' ? 'What can you teach?' : 'What do you want to learn?'}
              </h2>
              <p className="text-gray-600 mb-4">Select all subjects that apply</p>
              
              <div className="mb-4">
                <button
                  onClick={() => setShowAllSubjects(!showAllSubjects)}
                  className="text-blue-500 hover:text-blue-600 text-sm"
                >
                  {showAllSubjects ? '← Show Popular Subjects' : 'View All Subjects →'}
                </button>
              </div>
              
              <div className="max-h-96 overflow-y-auto space-y-6 mb-6">
                {subjectOptions.map(([category, subjects]) => (
                  <div key={category}>
                    <h3 className="text-sm text-gray-600 mb-3">{category}</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {(subjects as string[]).map((subject) => (
                        <button
                          key={subject}
                          onClick={() => handleSubjectToggle(subject)}
                          className={`p-2 border-2 rounded-lg transition-colors text-xs ${
                            formData.subjects.includes(subject)
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {subject}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">
                  Selected: <span className="font-semibold">{formData.subjects.length}</span> subjects
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Availability & Preferences */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl text-gray-900 mb-6">
                {formData.role === 'tutor' ? 'When are you available?' : 'Almost done!'}
              </h2>
              
              {formData.role === 'tutor' && (
                <>
                  <div className="mb-6">
                    <label className="block text-gray-700 mb-3">Available Times</label>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => handleTimeToggle(slot)}
                          className={`p-3 border-2 rounded-lg transition-colors text-sm ${
                            formData.availableTimes.includes(slot)
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Hourly Rate (Credits)</label>
                    <input
                      type="number"
                      value={formData.hourlyRate}
                      onChange={(e) => setFormData({ ...formData, hourlyRate: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="5"
                      max="100"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Recommended: 10-20 credits/hour
                    </p>
                  </div>
                </>
              )}

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  ✨ You'll receive <span className="font-semibold">50 free credits</span> to get started!
                </p>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            )}
            
            <button
              onClick={step === 3 ? handleComplete : handleNext}
              disabled={loading || !formData.role || !formData.age || !formData.grade}
              className="ml-auto bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400 flex items-center gap-2"
            >
              {loading ? 'Saving...' : step === 3 ? 'Complete' : 'Next'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
