import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import CapabilityShowcase from '@/components/landing/CapabilityShowcase';
import FeatureExplorer from '@/components/landing/FeatureExplorer';
import { Sparkles, Zap, Shield, Layers, Video, Image, Music, FileText } from 'lucide-react';

const allFeatures = [
  {
    icon: Video,
    title: 'AI Video Generation',
    description: 'Create stunning videos from text prompts with AI-powered cinematography. Generate marketing videos, social content, and more in minutes.',
    capabilities: ['Text-to-video generation', '4K/8K resolution support', 'Custom style presets', 'Batch processing']
  },
  {
    icon: Image,
    title: 'Image Creation',
    description: 'Generate high-quality images in any style, from photorealistic to artistic. Perfect for marketing, social media, and creative projects.',
    capabilities: ['Photorealistic rendering', 'Artistic style transfer', 'Background removal', 'Image upscaling']
  },
  {
    icon: Music,
    title: 'Audio Synthesis',
    description: 'Produce music, voiceovers, and sound effects with advanced AI models. Create professional audio content without a studio.',
    capabilities: ['Voice cloning', 'Music generation', 'Sound effects', 'Audio enhancement']
  },
  {
    icon: FileText,
    title: 'Text Generation',
    description: 'Write compelling copy, scripts, and content with intelligent AI assistance. From blog posts to marketing copy.',
    capabilities: ['Long-form content', 'SEO optimization', 'Multi-language support', 'Tone customization']
  },
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Our optimized infrastructure delivers results in seconds, not minutes. Generate content at scale without waiting.',
    capabilities: ['Sub-30 second generation', 'Parallel processing', 'Real-time previews', 'Instant iterations']
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance certifications keep your data safe. SOC 2 Type II certified and GDPR compliant.',
    capabilities: ['AES-256 encryption', 'SOC 2 certified', 'GDPR compliant', 'Data isolation']
  },
  {
    icon: Layers,
    title: 'Seamless Integrations',
    description: 'Connect with your favorite tools and platforms. API access, webhooks, and native integrations available.',
    capabilities: ['REST API', 'Webhooks', 'Zapier integration', 'Custom plugins']
  },
  {
    icon: Sparkles,
    title: 'Smart Workflows',
    description: 'Automate your content creation pipeline with intelligent AI workflows. Chain models together for complex tasks.',
    capabilities: ['Workflow automation', 'Template library', 'Batch operations', 'Scheduled generation']
  }
];

export default function Features() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Powerful <span className="text-gradient-cyan-magenta">Features</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[#B4B8C5] max-w-2xl mx-auto"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Everything you need to create professional content at scale with cutting-edge AI technology
          </motion.p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] transition-all duration-300"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {feature.title}
                      </h3>
                      <p className="text-[#B4B8C5] mb-4 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {feature.capabilities.map((cap, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-[#B4B8C5]"
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CapabilityShowcase />
      <FeatureExplorer />
      <Footer />
    </div>
  );
}
