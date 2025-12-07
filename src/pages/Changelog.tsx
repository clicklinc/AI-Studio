import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Sparkles, Zap, Bug, Shield } from 'lucide-react';

const changelogEntries = [
  {
    version: '2.5.0',
    date: 'January 15, 2024',
    type: 'feature',
    title: '8K Video Generation',
    description: 'Introducing 8K resolution support for video generation. Create ultra-high-definition content for professional productions.',
    changes: [
      'Added 8K resolution option for video generation',
      'Improved video encoding quality',
      'New cinematic presets for film-quality output',
      'Enhanced motion smoothing algorithms'
    ]
  },
  {
    version: '2.4.2',
    date: 'January 10, 2024',
    type: 'improvement',
    title: 'Performance Improvements',
    description: 'Major performance optimizations across all generation types.',
    changes: [
      '40% faster image generation',
      'Reduced API latency by 25%',
      'Improved batch processing efficiency',
      'Better memory management'
    ]
  },
  {
    version: '2.4.1',
    date: 'January 5, 2024',
    type: 'bugfix',
    title: 'Bug Fixes',
    description: 'Various bug fixes and stability improvements.',
    changes: [
      'Fixed audio sync issues in video generation',
      'Resolved image upscaling artifacts',
      'Fixed webhook delivery failures',
      'Corrected billing calculation errors'
    ]
  },
  {
    version: '2.4.0',
    date: 'December 20, 2023',
    type: 'feature',
    title: 'Voice Cloning',
    description: 'Clone any voice with just 30 seconds of audio. Create personalized voiceovers at scale.',
    changes: [
      'New voice cloning feature',
      'Support for 50+ languages',
      'Emotion control for generated speech',
      'Real-time voice preview'
    ]
  },
  {
    version: '2.3.0',
    date: 'December 1, 2023',
    type: 'security',
    title: 'Security Enhancements',
    description: 'Enhanced security features and compliance certifications.',
    changes: [
      'SOC 2 Type II certification',
      'Enhanced API key management',
      'New audit logging features',
      'Improved data encryption'
    ]
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'feature': return Sparkles;
    case 'improvement': return Zap;
    case 'bugfix': return Bug;
    case 'security': return Shield;
    default: return Sparkles;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'feature': return 'from-[#00D9FF] to-[#0EA5E9]';
    case 'improvement': return 'from-[#8B5CF6] to-[#A855F7]';
    case 'bugfix': return 'from-[#FF006E] to-[#EC4899]';
    case 'security': return 'from-[#10B981] to-[#059669]';
    default: return 'from-[#00D9FF] to-[#FF006E]';
  }
};

export default function Changelog() {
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
            <span className="text-gradient-cyan-magenta">Changelog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[#B4B8C5]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Stay up to date with the latest features, improvements, and fixes
          </motion.p>
        </div>
      </section>

      {/* Changelog Entries */}
      <section className="py-10 px-20">
        <div className="max-w-[900px] mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9FF] via-[#FF006E] to-[#8B5CF6]" />

            {/* Entries */}
            <div className="space-y-12">
              {changelogEntries.map((entry, index) => {
                const Icon = getTypeIcon(entry.type);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative pl-20"
                  >
                    {/* Timeline Dot */}
                    <div className={`absolute left-4 w-8 h-8 rounded-full bg-gradient-to-br ${getTypeColor(entry.type)} 
                                  flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>

                    {/* Content */}
                    <div className="glass-card rounded-2xl p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm font-bold"
                              style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          v{entry.version}
                        </span>
                        <span className="text-[#6B7280]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {entry.date}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {entry.title}
                      </h3>
                      <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {entry.description}
                      </p>
                      <ul className="space-y-2">
                        {entry.changes.map((change, i) => (
                          <li key={i} className="flex items-start gap-3 text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] mt-2 flex-shrink-0" />
                            {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
