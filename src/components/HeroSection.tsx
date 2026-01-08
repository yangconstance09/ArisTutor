import { Search, Users, GraduationCap, BookOpen, Sparkles, Award } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-400 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <h1 className="text-5xl md:text-6xl">
                Learn & Earn with Peer-to-Peer Support
              </h1>
              <div className="flex-shrink-0">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                  <GraduationCap className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
            <p className="text-xl mb-8 text-blue-50">
              Connect with verified tutors, exchange knowledge, and build your academic
              skills - all while earning credits.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('auth')}
                className="bg-white text-blue-500 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Search className="w-5 h-5" />
                Get Help Now
              </button>
              <button
                onClick={() => onNavigate('auth')}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                Help Others
              </button>
            </div>
          </div>

          {/* Right illustration */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border-2 border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/20 rounded-2xl p-6 flex flex-col items-center justify-center">
                    <BookOpen className="w-12 h-12 mb-2" />
                    <span className="text-sm font-semibold">Learn</span>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-6 flex flex-col items-center justify-center">
                    <Users className="w-12 h-12 mb-2" />
                    <span className="text-sm font-semibold">Connect</span>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-6 flex flex-col items-center justify-center">
                    <Sparkles className="w-12 h-12 mb-2" />
                    <span className="text-sm font-semibold">Grow</span>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-6 flex flex-col items-center justify-center">
                    <Award className="w-12 h-12 mb-2" />
                    <span className="text-sm font-semibold">Earn</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-blue-600 rounded-full w-24 h-24 flex items-center justify-center font-bold text-lg shadow-lg">
                24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}