import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import PricingSection from '@/components/landing/PricingSection';
import FAQSection from '@/components/landing/FAQSection';

export default function Pricing() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      <div className="pt-20">
        <PricingSection />
        <FAQSection />
      </div>
      <Footer />
    </div>
  );
}
