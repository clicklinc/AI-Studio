import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Sparkles, Target, Heart, Zap } from 'lucide-react';

const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'CEO & Co-founder',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
  },
  {
    name: 'Sarah Johnson',
    role: 'CTO & Co-founder',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
  },
  {
    name: 'Marcus Williams',
    role: 'Head of AI Research',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80'
  },
  {
    name: 'Emily Davis',
    role: 'Head of Product',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
  }
];

const values = [
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'We push the boundaries of what\'s possible with AI technology'
  },
  {
    icon: Target,
    title: 'Quality',
    description: 'We\'re obsessed with delivering the highest quality outputs'
  },
  {
    icon: Heart,
    title: 'Community',
    description: 'We build for and with our community of creators'
  },
  {
    icon: Zap,
    title: 'Speed',
    description: 'We move fast and ship features that matter'
  }
];

export default function About() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            About <span className="text-gradient-cyan-magenta">AI Studio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[#B4B8C5]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            We're on a mission to democratize content creation with AI
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Our Story
            </h2>
            <div className="space-y-4 text-[#B4B8C5] text-lg leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <p>
                AI Studio was founded in 2023 with a simple belief: everyone should have access to professional-quality content creation tools, regardless of their technical skills or budget.
              </p>
              <p>
                We saw how AI was transforming industries, but the tools were fragmented, complex, and expensive. We set out to build an all-in-one platform that makes AI content creation accessible to everyone.
              </p>
              <p>
                Today, AI Studio powers content creation for over 50,000 creators, marketers, and businesses worldwide. We've generated millions of images, videos, audio clips, and text pieces, helping our users bring their creative visions to life.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Our Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#FF006E]/20 flex items-center justify-center border border-white/10">
                    <Icon className="w-8 h-8 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {value.title}
                  </h3>
                  <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Meet the Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-white/10">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {member.name}
                </h3>
                <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50K+', label: 'Active Users' },
              { value: '10M+', label: 'Generations' },
              { value: '150+', label: 'AI Models' },
              { value: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gradient-cyan-magenta mb-2"
                     style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {stat.value}
                </div>
                <div className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
