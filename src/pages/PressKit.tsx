import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Download, FileText, Image, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pressAssets = [
  {
    title: 'Logo Pack',
    description: 'AI Studio logos in various formats (SVG, PNG, EPS)',
    icon: Sparkles,
    size: '2.4 MB'
  },
  {
    title: 'Brand Guidelines',
    description: 'Complete brand guidelines including colors, typography, and usage',
    icon: FileText,
    size: '5.1 MB'
  },
  {
    title: 'Product Screenshots',
    description: 'High-resolution screenshots of the AI Studio platform',
    icon: Image,
    size: '12.8 MB'
  },
  {
    title: 'Executive Photos',
    description: 'Professional headshots of our leadership team',
    icon: Image,
    size: '8.2 MB'
  }
];

const pressReleases = [
  {
    date: 'January 15, 2024',
    title: 'AI Studio Raises $50M Series B to Expand AI Content Platform',
    excerpt: 'Funding will accelerate product development and global expansion'
  },
  {
    date: 'December 1, 2023',
    title: 'AI Studio Launches Revolutionary Voice Cloning Feature',
    excerpt: 'New feature enables users to clone any voice with just 30 seconds of audio'
  },
  {
    date: 'October 15, 2023',
    title: 'AI Studio Surpasses 50,000 Active Users',
    excerpt: 'Platform sees 300% growth in user base over the past year'
  }
];

export default function PressKit() {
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
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Press <span className="text-gradient-cyan-magenta">Kit</span>
            </h1>
            <p className="text-xl text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Resources for media and press coverage
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                       transition-all duration-300 text-white font-semibold px-8 py-6 text-lg"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Full Press Kit
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-10 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              About AI Studio
            </h2>
            <div className="space-y-4 text-[#B4B8C5] text-lg leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <p>
                AI Studio is the leading all-in-one AI content generation platform, empowering creators, marketers, and businesses to produce professional-quality videos, images, audio, and text at scale.
              </p>
              <p>
                Founded in 2023, AI Studio has grown to serve over 50,000 active users worldwide, generating more than 10 million pieces of content. The platform integrates cutting-edge AI models including GPT-4, DALL-E 3, Stable Diffusion, and proprietary video generation technology.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-white/10">
              {[
                { value: '2023', label: 'Founded' },
                { value: '50K+', label: 'Users' },
                { value: '$75M', label: 'Total Funding' },
                { value: '150+', label: 'Team Members' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-gradient-cyan-magenta" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#6B7280]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Press Assets */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-8 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Press Assets
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pressAssets.map((asset, index) => {
              const Icon = asset.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-6 flex items-center gap-6 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                           transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#FF006E]/20 
                                flex items-center justify-center border border-white/10">
                    <Icon className="w-7 h-7 text-[#00D9FF]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {asset.title}
                    </h3>
                    <p className="text-[#B4B8C5] text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {asset.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[#6B7280] text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {asset.size}
                    </span>
                    <Download className="w-5 h-5 text-[#00D9FF] mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-8 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Press Releases
          </motion.h2>
          <div className="space-y-4">
            {pressReleases.map((release, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="text-[#00D9FF] text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {release.date}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {release.title}
                </h3>
                <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {release.excerpt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="py-20 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Media Contact
            </h2>
            <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              For press inquiries, please contact our communications team
            </p>
            <a href="mailto:press@aistudio.com" className="text-xl text-[#00D9FF] font-semibold hover:underline"
               style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              press@aistudio.com
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
