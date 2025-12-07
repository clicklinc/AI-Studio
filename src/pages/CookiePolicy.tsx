import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';

export default function CookiePolicy() {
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
            Cookie <span className="text-gradient-cyan-magenta">Policy</span>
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
                What Are Cookies
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Cookies are small text files that are stored on your device when you visit a website. They help us provide you with a better experience by remembering your preferences and understanding how you use our platform.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Types of Cookies We Use
              </h2>
              <div className="space-y-4 text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <p><strong className="text-white">Essential Cookies:</strong> Required for the website to function properly. These cannot be disabled.</p>
                <p><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors interact with our website.</p>
                <p><strong className="text-white">Functional Cookies:</strong> Remember your preferences and settings.</p>
                <p><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements.</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Managing Cookies
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                You can control and manage cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Third-Party Cookies
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We may use third-party services that set their own cookies, such as analytics providers and advertising networks. These cookies are governed by the respective third parties' privacy policies.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Contact Us
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                If you have questions about our use of cookies, please contact us at privacy@aistudio.com.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
