import { motion } from 'framer-motion';
import { Video, Image, Music, FileText, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const capabilities = [
  {
    icon: Video,
    title: 'Video Generation',
    description: 'Create stunning videos from text prompts with AI-powered cinematography',
    color: 'from-[#00D9FF] to-[#0EA5E9]',
    glowColor: 'rgba(0, 217, 255, 0.2)',
    image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=600&q=80',
    preview: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80'
  },
  {
    icon: Image,
    title: 'Image Creation',
    description: 'Generate high-quality images in any style, from photorealistic to artistic',
    color: 'from-[#FF006E] to-[#EC4899]',
    glowColor: 'rgba(255, 0, 110, 0.2)',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80',
    preview: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80'
  },
  {
    icon: Music,
    title: 'Audio Synthesis',
    description: 'Produce music, voiceovers, and sound effects with advanced AI models',
    color: 'from-[#8B5CF6] to-[#A855F7]',
    glowColor: 'rgba(139, 92, 246, 0.2)',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80',
    preview: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
  },
  {
    icon: FileText,
    title: 'Text Generation',
    description: 'Write compelling copy, scripts, and content with intelligent AI assistance',
    color: 'from-[#10B981] to-[#059669]',
    glowColor: 'rgba(16, 185, 129, 0.2)',
    image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&q=80',
    preview: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80'
  }
];

export default function CapabilityShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedCapability, setSelectedCapability] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#8B5CF6] rounded-full blur-[200px] opacity-10" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#00D9FF] rounded-full blur-[200px] opacity-10" />
      </div>
      
      <div className="relative max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
            Multi-Modal AI <span className="text-gradient-cyan-magenta">Capabilities</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            One platform, infinite possibilities. Create any type of content with state-of-the-art AI models.
          </p>
        </motion.div>

        {/* Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedCapability(index)}
                className="relative group cursor-pointer"
              >
                <motion.div
                  animate={{
                    y: hoveredIndex === index ? -8 : 0,
                    scale: hoveredIndex === index ? 1.02 : 1
                  }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-8 h-full relative overflow-hidden"
                  style={{
                    boxShadow: hoveredIndex === index 
                      ? `0 8px 32px rgba(0,0,0,0.4), 0 0 80px ${capability.glowColor}`
                      : '0 8px 32px rgba(0,0,0,0.4)'
                  }}
                >
                  {/* Gradient Background on Hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                    className={`absolute inset-0 bg-gradient-to-br ${capability.color}`}
                  />

                  <div className="relative z-10">
                    {/* Preview Image */}
                    <div className="relative h-32 -mx-8 -mt-8 mb-6 overflow-hidden rounded-t-2xl">
                      <img 
                        src={capability.image} 
                        alt={capability.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-[#0A0E1A]/50 to-transparent" />
                      {/* Icon Badge */}
                      <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${capability.color} 
                                    flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {capability.title}
                    </h3>
                    <p className="text-[#B4B8C5] mb-6 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {capability.description}
                    </p>

                    {/* Try Now Button - Appears on Hover */}
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: hoveredIndex === index ? 1 : 0,
                        y: hoveredIndex === index ? 0 : 10
                      }}
                      className={`flex items-center gap-2 text-white font-semibold bg-gradient-to-r ${capability.color} 
                               px-4 py-2 rounded-lg`}
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      Try Now
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
        >
          {[
            { value: '10M+', label: 'Content Generated' },
            { value: '99.9%', label: 'Uptime' },
            { value: '<30s', label: 'Avg. Generation Time' },
            { value: '150+', label: 'AI Models' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-gradient-cyan-magenta mb-2" 
                   style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {stat.value}
              </div>
              <div className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Modal for Detailed View */}
      {selectedCapability !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
             onClick={() => setSelectedCapability(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${capabilities[selectedCapability].color} 
                          flex items-center justify-center mb-6`}>
              {(() => {
                const Icon = capabilities[selectedCapability].icon;
                return <Icon className="w-10 h-10 text-white" />;
              })()}
            </div>
            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              {capabilities[selectedCapability].title}
            </h3>
            <p className="text-[#B4B8C5] text-lg mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {capabilities[selectedCapability].description}
            </p>
            <div className="aspect-video rounded-xl overflow-hidden relative">
              <img 
                src={capabilities[selectedCapability].preview}
                alt={capabilities[selectedCapability].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all">
                  {(() => {
                    const Icon = capabilities[selectedCapability].icon;
                    return <Icon className="w-8 h-8 text-white" />;
                  })()}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
