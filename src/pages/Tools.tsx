import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Video, Image, Music, FileText, Wand2, Palette, Mic, Code, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';

const tools = [
  {
    icon: Video,
    title: 'Video Generator',
    description: 'Create stunning videos from text prompts with AI-powered cinematography and effects.',
    color: 'from-[#00D9FF] to-[#0EA5E9]',
    features: ['4K Resolution', 'Custom Styles', 'Voice Sync'],
    image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=600&q=80'
  },
  {
    icon: Image,
    title: 'Image Creator',
    description: 'Generate high-quality images in any style, from photorealistic to artistic masterpieces.',
    color: 'from-[#FF006E] to-[#EC4899]',
    features: ['8K Output', 'Style Transfer', 'Batch Generation'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80'
  },
  {
    icon: Music,
    title: 'Audio Studio',
    description: 'Produce music, voiceovers, and sound effects with advanced AI audio models.',
    color: 'from-[#8B5CF6] to-[#A855F7]',
    features: ['Voice Cloning', 'Music Generation', 'Sound Effects'],
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80'
  },
  {
    icon: FileText,
    title: 'Text Writer',
    description: 'Write compelling copy, scripts, and content with intelligent AI assistance.',
    color: 'from-[#10B981] to-[#059669]',
    features: ['SEO Optimized', 'Multiple Tones', 'Translations'],
    image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&q=80'
  },
  {
    icon: Wand2,
    title: 'Background Remover',
    description: 'Instantly remove backgrounds from images with pixel-perfect precision.',
    color: 'from-[#F59E0B] to-[#D97706]',
    features: ['One-Click', 'Batch Processing', 'Edge Refinement'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'
  },
  {
    icon: Palette,
    title: 'Style Transfer',
    description: 'Transform images into different artistic styles inspired by famous artists.',
    color: 'from-[#EF4444] to-[#DC2626]',
    features: ['100+ Styles', 'Custom Training', 'Real-time Preview'],
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80'
  },
  {
    icon: Mic,
    title: 'Voice Cloner',
    description: 'Clone any voice with just a few seconds of audio for realistic speech synthesis.',
    color: 'from-[#06B6D4] to-[#0891B2]',
    features: ['Instant Cloning', 'Emotion Control', 'Multi-language'],
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80'
  },
  {
    icon: Code,
    title: 'Code Assistant',
    description: 'Generate, debug, and optimize code with AI-powered programming assistance.',
    color: 'from-[#6366F1] to-[#4F46E5]',
    features: ['50+ Languages', 'Auto-Complete', 'Bug Detection'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80'
  }
];

export default function Tools() {
  return (
    <div className="min-h-screen bg-[#0A0E1A]">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-8 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#00D9FF] rounded-full blur-[200px] opacity-10" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#FF006E] rounded-full blur-[200px] opacity-10" />
        </div>

        <div className="relative max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
              <Sparkles className="w-4 h-4 text-[#00D9FF]" />
              <span className="text-[#B4B8C5] text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                Powerful AI Tools
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              AI-Powered{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#FF006E] to-[#8B5CF6] bg-clip-text text-transparent">
                Creative Tools
              </span>
            </h1>
            
            <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Everything you need to create stunning content. From video generation to voice cloning, 
              our suite of AI tools empowers your creativity.
            </p>

            <Link to="/signup">
              <Button
                className="h-14 px-8 bg-gradient-to-r from-[#00D9FF] to-[#FF006E] 
                         hover:shadow-[0_0_30px_rgba(0,217,255,0.4)] transition-all duration-300 
                         text-white font-semibold text-lg"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Start Creating Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="relative py-20 px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group glass-card rounded-2xl overflow-hidden border border-white/10 
                           hover:border-white/20 transition-all duration-300
                           hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={tool.image} 
                      alt={tool.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-[#0A0E1A]/50 to-transparent" />
                    <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} 
                                  flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {tool.title}
                    </h3>
                    <p className="text-[#B4B8C5] text-sm mb-4 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {tool.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tool.features.map((feature, i) => (
                        <span 
                          key={i}
                          className="px-2 py-1 text-xs rounded-md bg-white/5 text-[#B4B8C5]"
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Button
                      variant="ghost"
                      className={`w-full text-white hover:bg-gradient-to-r ${tool.color} hover:text-white transition-all`}
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      Try Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center border border-white/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF]/10 via-[#FF006E]/10 to-[#8B5CF6]/10" />
            
            <div className="relative">
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                Ready to Create?
              </h2>
              <p className="text-[#B4B8C5] text-lg mb-8 max-w-xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Join thousands of creators using AI Studio to bring their ideas to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    className="h-12 px-8 bg-gradient-to-r from-[#00D9FF] to-[#FF006E] 
                             hover:shadow-[0_0_30px_rgba(0,217,255,0.4)] transition-all duration-300 
                             text-white font-semibold"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button
                    variant="outline"
                    className="h-12 px-8 border-white/20 text-white hover:bg-white/10"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
