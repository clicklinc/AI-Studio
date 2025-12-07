import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const openPositions = [
  {
    title: 'Senior AI Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'Build and optimize our core AI models and infrastructure'
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design intuitive interfaces for our AI content creation tools'
  },
  {
    title: 'Full Stack Developer',
    department: 'Engineering',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Build scalable web applications and APIs'
  },
  {
    title: 'Machine Learning Researcher',
    department: 'Research',
    location: 'San Francisco, CA',
    type: 'Full-time',
    description: 'Research and develop next-generation AI models'
  },
  {
    title: 'Developer Advocate',
    department: 'Developer Relations',
    location: 'Remote',
    type: 'Full-time',
    description: 'Help developers succeed with our API and tools'
  },
  {
    title: 'Customer Success Manager',
    department: 'Customer Success',
    location: 'Remote',
    type: 'Full-time',
    description: 'Ensure our enterprise customers achieve their goals'
  }
];

const benefits = [
  'Competitive salary & equity',
  'Health, dental & vision insurance',
  'Unlimited PTO',
  'Remote-first culture',
  'Learning & development budget',
  'Home office stipend',
  'Wellness programs',
  'Team retreats'
];

export default function Careers() {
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
              <Briefcase className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Join Our <span className="text-gradient-cyan-magenta">Team</span>
            </h1>
            <p className="text-xl text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Help us build the future of AI-powered content creation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-8 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Why Work With Us
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-xl p-4 text-center"
              >
                <span className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-8 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Open Positions
          </motion.h2>
          <div className="space-y-4">
            {openPositions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                         transition-all duration-300 cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {position.title}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-[#B4B8C5]"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                        {position.department}
                      </span>
                    </div>
                    <p className="text-[#B4B8C5] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {position.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <Button
                    className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold 
                             group-hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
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
              Don't see the right role?
            </h2>
            <p className="text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              We're always looking for talented people. Send us your resume and we'll keep you in mind.
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold px-8 py-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Send Your Resume
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
