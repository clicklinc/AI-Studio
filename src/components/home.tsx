import StickyHeader from './landing/StickyHeader';
import HeroSection from './landing/HeroSection';
import CapabilityShowcase from './landing/CapabilityShowcase';
import FeatureExplorer from './landing/FeatureExplorer';
import SocialProof from './landing/SocialProof';
import PricingSection from './landing/PricingSection';
import UseCaseScenarios from './landing/UseCaseScenarios';
import TechStack from './landing/TechStack';
import FAQSection from './landing/FAQSection';
import Footer from './landing/Footer';

function Home() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      <HeroSection />
      <CapabilityShowcase />
      <FeatureExplorer />
      <SocialProof />
      <PricingSection />
      <UseCaseScenarios />
      <TechStack />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default Home;
