import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Handshake, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const partnerTypes = [
  {
    title: 'Technology Partners',
    description: 'Integrate AI Studio into your platform or build on top of our API',
    benefits: [
      'API access and documentation',
      'Technical support and integration help',
      'Co-marketing opportunities',
      'Revenue sharing programs'
    ]
  },
  {
    title: 'Agency Partners',
    description: 'Offer AI content creation services to your clients',
    benefits: [
      'White-label solutions',
      'Volume discounts',
      'Dedicated account manager',
      'Training and certification'
    ]
  },
  {
    title: 'Reseller Partners',
    description: 'Sell AI Studio to your customer base',
    benefits: [
      'Competitive margins',
      'Sales enablement resources',
      'Lead sharing program',
      'Partner portal access'
    ]
  }
];

const featuredPartners = [
  'TechCorp', 'MediaFlow', 'CreativeHub', 'DigitalFirst',
  'ContentPro', 'MarketingAI', 'StudioMax', 'BrandForge'
];

export default function Partners() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
              <Handshake className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Partner <span className="text-gradient-cyan-magenta">Program</span>
            </h1>
            <p className="text-xl text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Join our partner ecosystem and grow your business with AI Studio
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                       transition-all duration-300 text-white font-semibold px-8 py-6 text-lg"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Become a Partner
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnerTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {type.title}
                </h3>
                <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {type.description}
                </p>
                <ul className="space-y-3">
                  {type.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                    flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Our Partners
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredPartners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-xl p-8 flex items-center justify-center"
              >
                <span className="text-2xl font-bold text-white/40" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Ready to Partner?
            </h2>
            <p className="text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Fill out our partner application and our team will be in touch within 48 hours
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold px-8 py-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Apply Now
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
