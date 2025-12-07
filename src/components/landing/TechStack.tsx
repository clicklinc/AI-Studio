import { motion } from 'framer-motion';
import { Cpu, Zap, Shield, Globe } from 'lucide-react';

const techBadges = [
  { name: 'GPT-4', category: 'Text', logo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&q=80' },
  { name: 'DALL-E 3', category: 'Image', logo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&q=80' },
  { name: 'Stable Diffusion', category: 'Image', logo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&q=80' },
  { name: 'Runway ML', category: 'Video', logo: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=100&q=80' },
  { name: 'ElevenLabs', category: 'Audio', logo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80' },
  { name: 'Whisper', category: 'Audio', logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&q=80' },
  { name: 'Claude', category: 'Text', logo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&q=80' },
  { name: 'Midjourney', category: 'Image', logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&q=80' }
];

const features = [
  {
    icon: Cpu,
    title: 'Advanced AI Models',
    description: 'Powered by the latest generation of AI technology'
  },
  {
    icon: Zap,
    title: 'Lightning Performance',
    description: 'Optimized infrastructure for instant results'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and data protection'
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Distributed servers for worldwide availability'
  }
];

export default function TechStack() {
  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Visual */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=80" 
          alt="Tech Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A] via-[#0A0E1A]/80 to-[#0A0E1A]" />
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
            Powered by <span className="text-gradient-cyan-magenta">Cutting-Edge Technology</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            We integrate the world's most advanced AI models to deliver unmatched quality
          </p>
        </motion.div>

        {/* Central Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-20"
        >
          {/* Center Hub */}
          <div className="relative z-10 w-48 h-48 mx-auto glass-card rounded-full 
                        flex items-center justify-center
                        shadow-[0_0_100px_rgba(0,217,255,0.3)]">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                            rounded-full flex items-center justify-center">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <div className="text-white font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                AI Studio
              </div>
              <div className="text-xs text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Core Engine
              </div>
            </div>
          </div>

          {/* Orbiting Tech Badges */}
          <div className="absolute inset-0 flex items-center justify-center">
            {techBadges.map((badge, index) => {
              const angle = (index / techBadges.length) * 2 * Math.PI;
              const radius = 280;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  animate={{
                    x: [x, x * 1.05, x],
                    y: [y, y * 1.05, y]
                  }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                  }}
                  className="glass-card px-4 py-2 rounded-lg whitespace-nowrap flex items-center gap-2
                           hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-md overflow-hidden">
                    <img src={badge.logo} alt={badge.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm" 
                         style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {badge.name}
                    </div>
                    <div className="text-xs text-[#B4B8C5]" 
                         style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      {badge.category}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {techBadges.map((_, index) => {
              const angle = (index / techBadges.length) * 2 * Math.PI;
              const radius = 280;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.line
                  key={index}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  x1="50%"
                  y1="50%"
                  x2={`calc(50% + ${x}px)`}
                  y2={`calc(50% + ${y}px)`}
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              );
            })}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D9FF" />
                <stop offset="100%" stopColor="#FF006E" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#FF006E]/20 
                              flex items-center justify-center border border-white/10">
                  <Icon className="w-8 h-8 text-[#00D9FF]" />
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
  );
}
