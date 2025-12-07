import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles, Play } from 'lucide-react';
import { useState } from 'react';

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsSuccess(false);
        setEmail('');
      }, 2000);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 bg-[#0A0E1A]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#00D9FF] rounded-full blur-[150px] animate-pulse" 
               style={{ animationDuration: '8s' }} />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#FF006E] rounded-full blur-[150px] animate-pulse" 
               style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] bg-[#8B5CF6] rounded-full blur-[150px] animate-pulse" 
               style={{ animationDuration: '12s', animationDelay: '4s' }} />
        </div>
      </div>

      {/* Dot Grid Pattern */}
      <div className="absolute inset-0 opacity-20" 
           style={{ 
             backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
             backgroundSize: '40px 40px'
           }} />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-20 py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-7xl font-extrabold leading-tight mb-6" 
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                <span className="text-white">Create Anything</span>
                <br />
                <span className="text-gradient-cyan-magenta">With AI Power</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-[#B4B8C5] leading-relaxed max-w-xl"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Generate stunning videos, images, audio, and text with cutting-edge AI models. 
              The all-in-one content studio for creators, marketers, and businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-4"
            >
              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                         transition-all duration-300 hover:scale-105 text-white font-semibold px-8 py-6 text-lg"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Creating Free
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="glass-card border-white/20 hover:bg-white/10 text-white font-semibold px-8 py-6 text-lg
                         transition-all duration-300 hover:scale-105"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-8 pt-4"
            >
              <div className="flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80'
                ].map((src, i) => (
                  <img 
                    key={i} 
                    src={src}
                    alt={`User ${i + 1}`}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#0A0E1A]" 
                  />
                ))}
              </div>
              <div className="text-sm text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <span className="text-white font-semibold">50,000+</span> creators already using AI Studio
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Mockups with Real Images */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[600px] hidden lg:block"
          >
            {/* Main Hero Image - AI Generated Art */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotateY: [0, 3, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 right-0 w-[420px] h-[320px] glass-card rounded-2xl overflow-hidden
                       shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80" 
                alt="AI Generated Art"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      AI Video Generation
                    </p>
                    <p className="text-white/60 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      4K • 60fps • Cinematic
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Secondary Image - Creative Design */}
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotateY: [0, -3, 0]
              }}
              transition={{ 
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-16 left-0 w-[320px] h-[240px] glass-card rounded-2xl overflow-hidden
                       shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(255,0,110,0.15)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80" 
                alt="AI Image Creation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FF006E] to-[#8B5CF6] 
                                rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Image Creation
                    </p>
                    <p className="text-white/60 text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      8K Resolution
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Small Floating Card - Audio */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                x: [0, 5, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute top-[340px] right-[60px] w-[180px] glass-card rounded-xl p-4
                       shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_40px_rgba(139,92,246,0.15)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&q=80" 
                    alt="Audio Waveform"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-xs" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Audio AI
                  </p>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [8, 16, 8] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        className="w-1 bg-gradient-to-t from-[#8B5CF6] to-[#00D9FF] rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Email Capture Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
             onClick={() => setIsModalOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {!isSuccess ? (
              <>
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  Start Creating Today
                </h3>
                <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Enter your email to get started with AI Studio
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white 
                             placeholder:text-[#6B7280] focus:outline-none focus:border-[#00D9FF]"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                             transition-all duration-300 text-white font-semibold py-6"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Get Started
                  </Button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                           rounded-full flex items-center justify-center"
                >
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                  Welcome Aboard!
                </h3>
                <p className="text-[#B4B8C5] mt-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Check your email to get started
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}
