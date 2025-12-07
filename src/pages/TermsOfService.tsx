import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';

export default function TermsOfService() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-10 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Terms of <span className="text-gradient-cyan-magenta">Service</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#6B7280]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Last updated: January 15, 2024
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                1. Acceptance of Terms
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                By accessing or using AI Studio, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                2. Use of Services
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                You may use our services only for lawful purposes and in accordance with these Terms. You agree not to use our services to generate content that is illegal, harmful, threatening, abusive, or otherwise objectionable.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                3. Account Registration
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                4. Intellectual Property
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Content generated through AI Studio is owned by you, subject to our underlying intellectual property rights. You grant us a license to use your content for the purpose of providing and improving our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                5. Payment Terms
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Paid subscriptions are billed in advance on a monthly or annual basis. All fees are non-refundable except as required by law or as explicitly stated in these Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                6. Limitation of Liability
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                AI Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                7. Termination
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We may terminate or suspend your account at any time for any reason, including violation of these Terms. Upon termination, your right to use our services will immediately cease.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                8. Contact
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                For questions about these Terms, please contact us at legal@aistudio.com.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
