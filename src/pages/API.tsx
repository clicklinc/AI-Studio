import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Code, Terminal, Zap, Shield, Globe, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const apiFeatures = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Sub-100ms response times with our globally distributed infrastructure'
  },
  {
    icon: Shield,
    title: 'Secure by Default',
    description: 'OAuth 2.0, API keys, and webhook signatures for maximum security'
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Edge servers worldwide ensure low latency from any location'
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Docs',
    description: 'Detailed documentation with examples in multiple languages'
  }
];

const codeExample = `import { AIStudio } from '@aistudio/sdk';

const client = new AIStudio({
  apiKey: process.env.AISTUDIO_API_KEY
});

// Generate an image
const image = await client.images.generate({
  prompt: "A futuristic city at sunset",
  style: "photorealistic",
  size: "1024x1024"
});

console.log(image.url);`;

export default function API() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
                Build with our <span className="text-gradient-cyan-magenta">API</span>
              </h1>
              <p className="text-xl text-[#B4B8C5] mb-8 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Integrate AI Studio's powerful content generation capabilities directly into your applications with our RESTful API and SDKs.
              </p>
              <div className="flex gap-4">
                <Button
                  className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                           transition-all duration-300 text-white font-semibold px-8 py-6 text-lg"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <Terminal className="mr-2 h-5 w-5" />
                  Get API Key
                </Button>
                <Button
                  variant="outline"
                  className="glass-card border-white/20 hover:bg-white/10 text-white font-semibold px-8 py-6 text-lg"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  View Docs
                </Button>
              </div>
            </motion.div>

            {/* Code Example */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card rounded-2xl p-6 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-[#6B7280] text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  example.ts
                </span>
              </div>
              <pre className="text-sm text-[#B4B8C5] overflow-x-auto" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                <code>{codeExample}</code>
              </pre>
            </motion.div>
          </div>
        </div>
      </section>

      {/* API Features */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {apiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-6 text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#FF006E]/20 flex items-center justify-center border border-white/10">
                    <Icon className="w-7 h-7 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Endpoints Section */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              API <span className="text-gradient-cyan-magenta">Endpoints</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              { method: 'POST', endpoint: '/v1/images/generate', description: 'Generate images from text prompts' },
              { method: 'POST', endpoint: '/v1/videos/generate', description: 'Create videos from descriptions' },
              { method: 'POST', endpoint: '/v1/audio/synthesize', description: 'Generate audio and voiceovers' },
              { method: 'POST', endpoint: '/v1/text/complete', description: 'Generate text completions' },
              { method: 'GET', endpoint: '/v1/generations/{id}', description: 'Retrieve generation status' },
              { method: 'DELETE', endpoint: '/v1/generations/{id}', description: 'Cancel a generation' }
            ].map((endpoint, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card rounded-xl p-4 flex items-center gap-4"
              >
                <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                  endpoint.method === 'POST' ? 'bg-green-500/20 text-green-400' :
                  endpoint.method === 'GET' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-red-500/20 text-red-400'
                }`} style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {endpoint.method}
                </span>
                <code className="text-white flex-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {endpoint.endpoint}
                </code>
                <span className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {endpoint.description}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
