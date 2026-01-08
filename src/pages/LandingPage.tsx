import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { HowItWorks } from '../components/HowItWorks';
import { SessionInterfacePreview } from '../components/SessionInterfacePreview';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    if (page === 'auth') {
      navigate('/auth');
    } else {
      navigate(`/${page}`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={handleNavigate} isLoggedIn={false} />
      <main>
        <HeroSection onNavigate={handleNavigate} />
        <FeaturesSection />
        <HowItWorks />
        <SessionInterfacePreview />
        <TestimonialsSection />
        <CTASection onNavigate={handleNavigate} />
      </main>
      <Footer />
    </div>
  );
}
