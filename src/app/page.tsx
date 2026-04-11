import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ProblemSection from '@/components/ProblemSection';
import ImpactSection from '@/components/ImpactSection';
import ServicesSection from '@/components/ServicesSection';
import FeaturedProgramSection from '@/components/FeaturedProgramSection';
import SocialCommunitySection from '@/components/SocialCommunitySection';
import CommunityCTASection from '@/components/CommunityCTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white/0">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <ImpactSection />
      <ServicesSection />
      <FeaturedProgramSection />
      <SocialCommunitySection />
      <CommunityCTASection />
      <Footer />
    </main>
  );
}
