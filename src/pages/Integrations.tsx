import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Puzzle, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const integrations = [
  { name: 'Zapier', category: 'Automation', description: 'Connect AI Studio to 5,000+ apps' },
  { name: 'Slack', category: 'Communication', description: 'Generate content directly in Slack' },
  { name: 'Notion', category: 'Productivity', description: 'Embed AI-generated content in Notion' },
  { name: 'Figma', category: 'Design', description: 'Generate images for your designs' },
  { name: 'WordPress', category: 'CMS', description: 'Auto-generate blog content' },
  { name: 'Shopify', category: 'E-commerce', description: 'Create product descriptions at scale' },
  { name: 'HubSpot', category: 'Marketing', description: 'Automate marketing content creation' },
  { name: 'Google Drive', category: 'Storage', description: 'Save generations to Drive' },
  { name: 'Dropbox', category: 'Storage', description: 'Sync content to Dropbox' },
  { name: 'Airtable', category: 'Database', description: 'Store and organize generations' },
  { name: 'Make', category: 'Automation', description: 'Build complex AI workflows' },
  { name: 'Discord', category: 'Communication', description: 'AI bot for your server' }
];

export default function Integrations() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
              <Puzzle className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Powerful <span className="text-gradient-cyan-magenta">Integrations</span>
            </h1>
            <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Connect AI Studio with your favorite tools and automate your content creation workflow
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                       transition-all duration-300 text-white font-semibold px-8 py-6 text-lg"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <Zap className="mr-2 h-5 w-5" />
              Browse All Integrations
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="glass-card rounded-2xl p-6 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                         transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#FF006E]/20 
                                flex items-center justify-center border border-white/10">
                    <span className="text-xl font-bold text-white">{integration.name[0]}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#B4B8C5]"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {integration.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {integration.name}
                </h3>
                <p className="text-[#B4B8C5] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {integration.description}
                </p>
                <div className="flex items-center text-[#00D9FF] font-semibold group-hover:gap-3 gap-2 transition-all"
                     style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Don't see your tool?
            </h2>
            <p className="text-xl text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Use our API to build custom integrations or request a new integration
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold px-8 py-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Request Integration
              </Button>
              <Button
                variant="outline"
                className="glass-card border-white/20 hover:bg-white/10 text-white font-semibold px-8 py-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                View API Docs
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
