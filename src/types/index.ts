export type UserRole = 'student' | 'tutor' | 'parent';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  age?: number;
  onboardingComplete: boolean;
  credits: number;
  subjects?: string[];
  availableTimes?: string[];
  hourlyRate?: number;
  parentId?: string;
}

export interface Session {
  id: string;
  studentId: string;
  tutorId: string;
  subjectId: string;
  subject: string;
  sessionType: 'instant' | 'scheduled' | 'group';
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  scheduledTime: string;
  duration: number;
  price: number;
  credits: number;
  studentRating?: number;
  studentFeedback?: string;
  tutorRating?: number;
  tutorFeedback?: string;
}

export interface Notification {
  id: string;
  type: 'session-reminder' | 'credit' | 'message' | 'general';
  title: string;
  message: string;
  timestamp: string;
  sessionId?: string;
  read: boolean;
}

export interface Tutor {
  id: string;
  name: string;
  subjects: string[];
  rating: number;
  totalSessions: number;
  verified: boolean;
  availableNow: boolean;
  pricePerHour: number;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earn' | 'spend' | 'purchase' | 'refund' | 'hold' | 'release';
  description: string;
  createdAt: string;
  status: 'pending' | 'completed' | 'cancelled' | 'on_hold';
}
