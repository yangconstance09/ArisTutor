import { GraduationCap, Bell } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function Header({ onNavigate, isLoggedIn }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <GraduationCap className="w-8 h-8 text-blue-500" />
            <span className="text-xl">
              <span className="font-semibold text-gray-900">Aris</span>
              <span className="text-cyan-400">Tutor</span>
            </span>
          </div>

          {/* Navigation - Only show if not logged in */}
          {!isLoggedIn && (
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-600 hover:text-blue-500 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-500 transition-colors">
                How It Works
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-blue-500 transition-colors">
                Testimonials
              </a>
            </nav>
          )}

          {/* Right side - Auth buttons */}
          {!isLoggedIn && (
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('auth')}
                className="text-gray-600 hover:text-blue-500 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => onNavigate('auth')}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}