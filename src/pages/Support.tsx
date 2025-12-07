import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import FAQSection from '@/components/landing/FAQSection';
import { Headphones, MessageCircle, Mail, FileText, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const supportOptions = [
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Get instant help from our support team',
    availability: 'Available 24/7',
    action: 'Start Chat'
  },
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Send us a detailed message',
    availability: 'Response within 24 hours',
    action: 'Send Email'
  },
  {
    icon: FileText,
    title: 'Documentation',
    description: 'Browse our comprehensive guides',
    availability: 'Always available',
    action: 'View Docs'
  }
];

const supportTiers = [
  {
    name: 'Community',
    description: 'For hobbyists and learners',
    features: ['Community forums', 'Documentation access', 'Public Discord'],
    responseTime: '48-72 hours'
  },
  {
    name: 'Priority',
    description: 'For professionals and teams',
    features: ['Priority email support', 'Live chat access', 'Screen sharing sessions', 'Dedicated Slack channel'],
    responseTime: '4 hours',
    highlighted: true
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    features: ['Dedicated support manager', '24/7 phone support', 'Custom SLA', 'On-site training'],
    responseTime: '1 hour'
  }
];

export default function Support() {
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
              <Headphones className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              How Can We <span className="text-gradient-cyan-magenta">Help?</span>
            </h1>
            <p className="text-xl text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our support team is here to help you succeed with AI Studio
            </p>
          </motion.div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {option.title}
                  </h3>
                  <p className="text-[#B4B8C5] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {option.description}
                  </p>
                  <p className="text-sm text-[#00D9FF] mb-6" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {option.availability}
                  </p>
                  <Button
                    className="w-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {option.action}
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support Tiers */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Support Tiers
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`glass-card rounded-2xl p-8 ${tier.highlighted ? 'ring-2 ring-[#00D9FF]' : ''}`}
              >
                {tier.highlighted && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white text-sm font-semibold mb-4 inline-block"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {tier.name}
                </h3>
                <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {tier.description}
                </p>
                <div className="flex items-center gap-2 mb-6 text-[#00D9FF]">
                  <Clock className="w-5 h-5" />
                  <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {tier.responseTime} response
                  </span>
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      <Shield className="w-4 h-4 text-[#00D9FF]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
}
