import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { BookOpen, Code, Video, Image, Music, FileText, ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';

const docCategories = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    description: 'Learn the basics of AI Studio',
    articles: ['Quick Start Guide', 'Authentication', 'Your First Generation', 'Understanding Credits']
  },
  {
    icon: Image,
    title: 'Image Generation',
    description: 'Create stunning images with AI',
    articles: ['Text-to-Image', 'Image-to-Image', 'Inpainting', 'Style Transfer', 'Upscaling']
  },
  {
    icon: Video,
    title: 'Video Generation',
    description: 'Produce AI-powered videos',
    articles: ['Text-to-Video', 'Video Editing', 'Animation', 'Video Enhancement']
  },
  {
    icon: Music,
    title: 'Audio Synthesis',
    description: 'Generate audio and voiceovers',
    articles: ['Text-to-Speech', 'Voice Cloning', 'Music Generation', 'Sound Effects']
  },
  {
    icon: FileText,
    title: 'Text Generation',
    description: 'Write with AI assistance',
    articles: ['Completions', 'Chat', 'Summarization', 'Translation']
  },
  {
    icon: Code,
    title: 'API Reference',
    description: 'Complete API documentation',
    articles: ['Authentication', 'Endpoints', 'Rate Limits', 'Webhooks', 'SDKs']
  }
];

export default function Documentation() {
  const [searchQuery, setSearchQuery] = useState('');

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
            <span className="text-gradient-cyan-magenta">Documentation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[#B4B8C5] mb-8"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Everything you need to build with AI Studio
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative max-w-xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documentation..."
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white 
                       placeholder:text-[#6B7280] focus:outline-none focus:border-[#00D9FF] transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Documentation Categories */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {docCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                           transition-all duration-300"
                >
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {category.title}
                  </h3>
                  <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {category.description}
                  </p>
                  <ul className="space-y-3">
                    {category.articles.map((article, i) => (
                      <li key={i}>
                        <a href="#" className="flex items-center gap-2 text-[#B4B8C5] hover:text-[#00D9FF] transition-colors group"
                           style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {article}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-8 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Popular Articles
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'How to generate your first image',
              'Understanding API rate limits',
              'Best practices for prompt engineering',
              'Setting up webhooks',
              'Optimizing generation quality',
              'Managing team access'
            ].map((article, index) => (
              <motion.a
                key={index}
                href="#"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors group"
              >
                <span className="text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {article}
                </span>
                <ArrowRight className="w-5 h-5 text-[#00D9FF] opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
