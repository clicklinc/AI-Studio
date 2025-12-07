import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Megaphone, GraduationCap, Film, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';

const useCases = [
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'Create compelling ad campaigns, social media content, and promotional videos',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    stats: '10x faster campaign creation'
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Develop engaging educational content, tutorials, and training materials',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    stats: '5x more engaging content'
  },
  {
    icon: Film,
    title: 'Entertainment',
    description: 'Produce creative videos, animations, and multimedia experiences',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    stats: '70% cost reduction'
  },
  {
    icon: Briefcase,
    title: 'Business',
    description: 'Generate presentations, reports, and professional communications',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    stats: '3x productivity boost'
  }
];

export default function UseCaseScenarios() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative py-32 bg-[#0A0E1A] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
            Built for <span className="text-gradient-cyan-magenta">Every Industry</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Discover how AI Studio transforms content creation across different sectors
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scrolling Showcase */}
      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 
                   glass-card rounded-full flex items-center justify-center text-white
                   hover:bg-white/10 transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 
                   glass-card rounded-full flex items-center justify-center text-white
                   hover:bg-white/10 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-20 py-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-shrink-0 w-[400px] snap-center group cursor-pointer"
              >
                <div className="glass-card rounded-3xl overflow-hidden h-full 
                              transition-all duration-300 hover:scale-105 
                              hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_80px_rgba(0,217,255,0.15)]">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={useCase.image}
                      alt={useCase.title}
                      className="w-full h-full object-cover transition-transform duration-500 
                               group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-[#0A0E1A]/50 to-transparent" />
                    
                    {/* Icon Badge */}
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-xl 
                                  bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                  flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {useCase.title}
                    </h3>
                    <p className="text-[#B4B8C5] mb-4 leading-relaxed" 
                       style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {useCase.description}
                    </p>
                    
                    {/* Stats Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                                  bg-gradient-to-r from-[#00D9FF]/20 to-[#FF006E]/20 
                                  border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E]" />
                      <span className="text-sm text-white font-semibold" 
                            style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                        {useCase.stats}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-16 px-20"
      >
        <p className="text-lg text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Ready to transform your industry?
        </p>
        <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#FF006E] 
                         text-white font-semibold hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                         transition-all duration-300 hover:scale-105"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Explore All Use Cases
        </button>
      </motion.div>
    </section>
  );
}
