import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Content Creator',
    company: 'Digital Nomad',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    rating: 5,
    text: 'AI Studio has completely transformed my content workflow. I can now create a week\'s worth of content in just a few hours. The quality is incredible!'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Marketing Director',
    company: 'TechFlow Inc',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 5,
    text: 'The ROI on AI Studio is phenomenal. We\'ve cut our content production costs by 70% while increasing output quality. It\'s a game-changer for marketing teams.'
  },
  {
    name: 'Emily Watson',
    role: 'Video Producer',
    company: 'Creative Studios',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    rating: 5,
    text: 'As a video producer, I was skeptical at first. But the AI-generated videos are stunning. It handles the heavy lifting so I can focus on creative direction.'
  },
  {
    name: 'David Kim',
    role: 'Entrepreneur',
    company: 'StartupLab',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    rating: 5,
    text: 'Perfect for startups on a budget. We get professional-quality content without hiring a full production team. The multi-modal capabilities are unmatched.'
  }
];

export default function SocialProof() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Visual */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80" 
          alt="Team Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A] via-[#0A0E1A]/95 to-[#0A0E1A]" />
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
            Loved by <span className="text-gradient-cyan-magenta">Creators Worldwide</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Join thousands of satisfied creators who trust AI Studio for their content needs
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-12 max-w-4xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white/10">
                    <img 
                      src={testimonials[currentIndex].avatar} 
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4 justify-center md:justify-start">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-xl text-white mb-6 leading-relaxed" 
                     style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    "{testimonials[currentIndex].text}"
                  </p>

                  {/* Author Info */}
                  <div>
                    <div className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 
                     glass-card rounded-full flex items-center justify-center text-white
                     hover:bg-white/10 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 
                     glass-card rounded-full flex items-center justify-center text-white
                     hover:bg-white/10 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 
                          ${index === currentIndex 
                            ? 'w-8 bg-gradient-to-r from-[#00D9FF] to-[#FF006E]' 
                            : 'bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badges with Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20"
        >
          <p className="text-center text-[#6B7280] mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Featured in
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {[
              { name: 'TechCrunch', logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&q=80' },
              { name: 'Forbes', logo: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80' },
              { name: 'Wired', logo: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=200&q=80' },
              { name: 'The Verge', logo: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=200&q=80' },
              { name: 'Product Hunt', logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&q=80' }
            ].map((brand, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.1 }}
                className="flex items-center gap-3 px-6 py-3 rounded-xl glass-card hover:bg-white/5 transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden opacity-60">
                  <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" />
                </div>
                <span 
                  className="text-xl font-bold text-white/30 hover:text-white/60 transition-colors"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {brand.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
