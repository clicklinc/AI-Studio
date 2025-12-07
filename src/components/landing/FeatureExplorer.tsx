import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Layers, Sparkles, Workflow } from 'lucide-react';

const features = [
  {
    id: 'workflow',
    icon: Workflow,
    title: 'Smart Workflows',
    description: 'Automate your content creation pipeline with intelligent AI workflows',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    details: [
      'Chain multiple AI models together',
      'Automated content refinement',
      'Batch processing capabilities',
      'Custom workflow templates'
    ]
  },
  {
    id: 'quality',
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'Industry-leading output quality with fine-tuned AI models',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
    details: [
      '4K video generation',
      'High-resolution images',
      'Studio-quality audio',
      'Professional-grade text'
    ]
  },
  {
    id: 'speed',
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate content in seconds with optimized AI infrastructure',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    details: [
      'Sub-30 second generation',
      'Real-time previews',
      'Instant iterations',
      'Parallel processing'
    ]
  },
  {
    id: 'integration',
    icon: Layers,
    title: 'Seamless Integration',
    description: 'Connect with your favorite tools and platforms',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
    details: [
      'API access',
      'Plugin ecosystem',
      'Cloud storage sync',
      'Export to any format'
    ]
  }
];

export default function FeatureExplorer() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Visual */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80" 
          alt="Tech Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A] via-[#0A0E1A]/90 to-[#0A0E1A]" />
      </div>
      
      <div className="relative max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
            Powerful <span className="text-gradient-cyan-magenta">Features</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Everything you need to create professional content at scale
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.button
                key={feature.id}
                onClick={() => setActiveTab(index)}
                className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300
                          ${activeTab === index 
                            ? 'glass-card text-white' 
                            : 'text-[#B4B8C5] hover:text-white'}`}
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  {feature.title}
                </div>
                
                {/* Active Indicator */}
                {activeTab === index && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00D9FF] to-[#FF006E] rounded-full"
                    style={{ boxShadow: '0 0 30px rgba(255, 0, 110, 0.5)' }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-3xl p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <div>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                              flex items-center justify-center mb-6`}>
                  {(() => {
                    const Icon = features[activeTab].icon;
                    return <Icon className="w-10 h-10 text-white" />;
                  })()}
                </div>

                <h3 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {features[activeTab].title}
                </h3>
                
                <p className="text-xl text-[#B4B8C5] mb-8 leading-relaxed" 
                   style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {features[activeTab].description}
                </p>

                <ul className="space-y-4">
                  {features[activeTab].details.map((detail, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3 text-[#B4B8C5]"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                    flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {detail}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Right: Visual Demo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative h-[400px] rounded-2xl overflow-hidden"
              >
                <img 
                  src={features[activeTab].image}
                  alt={features[activeTab].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/80 via-[#0A0E1A]/20 to-transparent" />
                
                {/* Animated Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] blur-2xl"
                  />
                </div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer"
                  >
                    {(() => {
                      const Icon = features[activeTab].icon;
                      return <Icon className="w-10 h-10 text-white" />;
                    })()}
                  </motion.div>
                </div>

                {/* Feature Badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass-card rounded-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
                      {(() => {
                        const Icon = features[activeTab].icon;
                        return <Icon className="w-5 h-5 text-white" />;
                      })()}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {features[activeTab].title}
                      </p>
                      <p className="text-white/60 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                        Interactive Demo
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
