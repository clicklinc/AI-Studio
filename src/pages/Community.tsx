import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Users, MessageCircle, Github, Twitter, Youtube, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const communityStats = [
  { value: '50K+', label: 'Community Members' },
  { value: '10K+', label: 'Discord Members' },
  { value: '5K+', label: 'GitHub Stars' },
  { value: '1M+', label: 'Creations Shared' }
];

const communityChannels = [
  {
    icon: MessageCircle,
    name: 'Discord',
    description: 'Join our Discord server for real-time discussions, support, and community events',
    members: '10,000+',
    color: 'from-[#5865F2] to-[#7289DA]'
  },
  {
    icon: Github,
    name: 'GitHub',
    description: 'Contribute to our open-source projects and explore community-built integrations',
    members: '5,000+',
    color: 'from-[#333] to-[#666]'
  },
  {
    icon: Twitter,
    name: 'Twitter',
    description: 'Follow us for the latest updates, tips, and community highlights',
    members: '25,000+',
    color: 'from-[#1DA1F2] to-[#0D8BD9]'
  },
  {
    icon: Youtube,
    name: 'YouTube',
    description: 'Watch tutorials, demos, and community showcases',
    members: '15,000+',
    color: 'from-[#FF0000] to-[#CC0000]'
  }
];

export default function Community() {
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
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Join Our <span className="text-gradient-cyan-magenta">Community</span>
            </h1>
            <p className="text-xl text-[#B4B8C5] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Connect with creators, share your work, and learn from the best
            </p>
            <Button
              className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                       transition-all duration-300 text-white font-semibold px-8 py-6 text-lg"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <Heart className="mr-2 h-5 w-5" />
              Join the Community
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gradient-cyan-magenta mb-2"
                     style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {stat.value}
                </div>
                <div className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Channels */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Connect With Us
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {communityChannels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)] 
                           transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start gap-6">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${channel.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                          {channel.name}
                        </h3>
                        <span className="text-[#00D9FF] font-semibold" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          {channel.members}
                        </span>
                      </div>
                      <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {channel.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Showcase */}
      <section className="py-20 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Community Creations
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80',
              'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=400&q=80',
              'https://images.unsplash.com/photo-1684779847639-fbcc5a57dfe9?w=400&q=80',
              'https://images.unsplash.com/photo-1683009427666-340595e57e43?w=400&q=80',
              'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400&q=80',
              'https://images.unsplash.com/photo-1684779847639-fbcc5a57dfe9?w=400&q=80',
              'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=400&q=80',
              'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80'
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`Community creation ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
