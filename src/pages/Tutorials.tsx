import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Play, Clock, BookOpen } from 'lucide-react';

const tutorials = [
  {
    title: 'Getting Started with AI Studio',
    description: 'Learn the basics of AI Studio and create your first AI-generated content',
    duration: '15 min',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80'
  },
  {
    title: 'Mastering Image Generation',
    description: 'Advanced techniques for creating stunning AI-generated images',
    duration: '25 min',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1547954575-855750c57bd3?w=800&q=80'
  },
  {
    title: 'Video Generation Deep Dive',
    description: 'Create professional videos with AI from text prompts',
    duration: '30 min',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80'
  },
  {
    title: 'Voice Cloning Tutorial',
    description: 'Clone any voice and create personalized voiceovers',
    duration: '20 min',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&q=80'
  },
  {
    title: 'Building AI Workflows',
    description: 'Automate your content creation with smart workflows',
    duration: '35 min',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80'
  },
  {
    title: 'API Integration Guide',
    description: 'Integrate AI Studio into your applications',
    duration: '40 min',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'
  }
];

const getLevelColor = (level: string) => {
  switch (level) {
    case 'Beginner': return 'bg-green-500/20 text-green-400';
    case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400';
    case 'Advanced': return 'bg-red-500/20 text-red-400';
    default: return 'bg-white/20 text-white';
  }
};

export default function Tutorials() {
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
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              <span className="text-gradient-cyan-magenta">Tutorials</span>
            </h1>
            <p className="text-xl text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Step-by-step guides to master AI content creation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tutorials Grid */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutorials.map((tutorial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                         transition-all duration-300 cursor-pointer group"
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={tutorial.image}
                    alt={tutorial.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                  flex items-center justify-center shadow-[0_0_30px_rgba(0,217,255,0.5)]">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(tutorial.level)}`}
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {tutorial.level}
                    </span>
                    <span className="flex items-center gap-1 text-[#6B7280] text-sm"
                          style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      <Clock className="w-4 h-4" />
                      {tutorial.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {tutorial.title}
                  </h3>
                  <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {tutorial.description}
                  </p>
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
