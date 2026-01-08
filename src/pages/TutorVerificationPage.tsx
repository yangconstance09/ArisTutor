import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { DocumentUpload } from '../components/DocumentUpload';
import { GraduationCap, Bell, CheckCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function TutorVerificationPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [verificationDocs, setVerificationDocs] = useState<Record<string, string>>({});

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
  };

  const handleDocumentUpload = (subject: string, filePath: string) => {
    setVerificationDocs(prev => ({ ...prev, [subject]: filePath }));
    toast.success('Document uploaded successfully! Verification pending review.');
  };

  if (!user) {
    return null;
  }

  const verificationStatus = [
    { subject: 'Calculus I', status: 'verified', grade: 'A' },
    { subject: 'Physics', status: 'pending', grade: 'B+' },
    { subject: 'Chemistry', status: 'not_submitted', grade: null },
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl text-gray-900 mb-6">Tutor Verification</h1>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            Upload your report cards or transcripts to verify your grades. Verified tutors receive a badge and can charge higher rates.
          </p>
        </div>

        {/* Verification Status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-xl text-gray-900 mb-4">Verification Status</h2>
          <div className="space-y-4">
            {verificationStatus.map((item) => (
              <div key={item.subject} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h3 className="text-gray-900 font-medium">{item.subject}</h3>
                    {item.grade && <p className="text-sm text-gray-600">Grade: {item.grade}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {item.status === 'verified' && (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm text-green-600">Verified</span>
                    </>
                  )}
                  {item.status === 'pending' && (
                    <>
                      <Clock className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm text-yellow-600">Pending</span>
                    </>
                  )}
                  {item.status === 'not_submitted' && (
                    <>
                      <XCircle className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-600">Not Submitted</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
          <h2 className="text-xl text-gray-900">Upload Verification Documents</h2>
          
          <DocumentUpload
            userId={user.id}
            docType="transcript"
            label="Academic Transcript"
            description="Upload your official transcript showing all your grades"
            onUploadSuccess={(filePath) => handleDocumentUpload('transcript', filePath)}
            existingDoc={verificationDocs['transcript']}
          />

          <DocumentUpload
            userId={user.id}
            docType="report_card"
            label="Report Card (Optional)"
            description="Upload your most recent report card for additional verification"
            onUploadSuccess={(filePath) => handleDocumentUpload('report_card', filePath)}
            existingDoc={verificationDocs['report_card']}
          />

          <DocumentUpload
            userId={user.id}
            docType="student_id"
            label="Student ID (Optional)"
            description="Upload your student ID card for identity verification"
            onUploadSuccess={(filePath) => handleDocumentUpload('student_id', filePath)}
            existingDoc={verificationDocs['student_id']}
          />

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">📝 Verification Guidelines</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>• Documents must be clear and readable</li>
              <li>• All grades must be visible</li>
              <li>• Documents will be reviewed within 24-48 hours</li>
              <li>• Personal information will be kept confidential</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
