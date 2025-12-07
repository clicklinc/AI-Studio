import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';

export default function PrivacyPolicy() {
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
            Privacy <span className="text-gradient-cyan-magenta">Policy</span>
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
                1. Information We Collect
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support. This may include your name, email address, payment information, and any content you create using our platform.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                2. How We Use Your Information
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and respond to your comments and questions.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                3. Information Sharing
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We do not share your personal information with third parties except as described in this policy. We may share information with service providers who assist us in operating our platform, when required by law, or with your consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                4. Data Security
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All data is encrypted using AES-256 encryption.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                5. Your Rights
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                You have the right to access, correct, or delete your personal information. You may also object to or restrict certain processing of your data. To exercise these rights, please contact us at privacy@aistudio.com.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                6. Cookies
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We use cookies and similar tracking technologies to collect information about your browsing activities. You can control cookies through your browser settings and other tools.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                7. Contact Us
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                If you have any questions about this Privacy Policy, please contact us at privacy@aistudio.com or write to us at AI Studio, 123 Innovation Way, San Francisco, CA 94105.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
