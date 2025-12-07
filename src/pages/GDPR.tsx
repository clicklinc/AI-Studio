import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Shield, Check } from 'lucide-react';

export default function GDPR() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-10 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              <span className="text-gradient-cyan-magenta">GDPR</span> Compliance
            </h1>
            <p className="text-xl text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our commitment to protecting your data under the General Data Protection Regulation
            </p>
          </motion.div>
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
                Your Rights Under GDPR
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                As a user in the European Economic Area, you have the following rights:
              </p>
              <ul className="space-y-3">
                {[
                  'Right to access your personal data',
                  'Right to rectification of inaccurate data',
                  'Right to erasure ("right to be forgotten")',
                  'Right to restrict processing',
                  'Right to data portability',
                  'Right to object to processing',
                  'Rights related to automated decision-making'
                ].map((right, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                  flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    {right}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Data Processing
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                We process your personal data based on legitimate interests, contractual necessity, legal obligations, or your consent. We only collect data that is necessary for providing our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Data Transfers
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                When we transfer data outside the EEA, we ensure appropriate safeguards are in place, including Standard Contractual Clauses approved by the European Commission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Data Protection Officer
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Our Data Protection Officer can be contacted at dpo@aistudio.com for any GDPR-related inquiries or to exercise your rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Supervisory Authority
              </h2>
              <p className="text-[#B4B8C5] leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                You have the right to lodge a complaint with a supervisory authority if you believe your data protection rights have been violated.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
