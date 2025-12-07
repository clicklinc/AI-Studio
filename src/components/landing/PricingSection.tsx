import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 29, annual: 290 },
    description: 'Perfect for individuals and hobbyists',
    icon: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&q=80',
    features: [
      '100 generations per month',
      'HD video & image quality',
      'Basic audio synthesis',
      'Text generation',
      'Email support',
      'Community access'
    ],
    highlighted: false
  },
  {
    name: 'Professional',
    price: { monthly: 99, annual: 990 },
    description: 'For creators and small teams',
    icon: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=100&q=80',
    features: [
      '1,000 generations per month',
      '4K video & image quality',
      'Advanced audio synthesis',
      'Priority text generation',
      'Priority support',
      'API access',
      'Custom workflows',
      'Team collaboration'
    ],
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: { monthly: 299, annual: 2990 },
    description: 'For large teams and businesses',
    icon: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&q=80',
    features: [
      'Unlimited generations',
      '8K video & image quality',
      'Studio-grade audio',
      'Advanced AI models',
      'Dedicated support',
      'Custom integrations',
      'White-label options',
      'SLA guarantee',
      'Training & onboarding'
    ],
    highlighted: false
  }
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#00D9FF] rounded-full blur-[200px] opacity-10" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#FF006E] rounded-full blur-[200px] opacity-10" />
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
            Simple, <span className="text-gradient-cyan-magenta">Transparent Pricing</span>
          </h2>
          <p className="text-xl text-[#B4B8C5] max-w-2xl mx-auto mb-8" 
             style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Choose the perfect plan for your content creation needs
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-lg ${!isAnnual ? 'text-white font-semibold' : 'text-[#B4B8C5]'}`}
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 rounded-full bg-white/10 transition-colors"
            >
              <motion.div
                animate={{ x: isAnnual ? 32 : 4 }}
                transition={{ duration: 0.3 }}
                className="absolute top-1 w-6 h-6 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E]"
              />
            </button>
            <span className={`text-lg ${isAnnual ? 'text-white font-semibold' : 'text-[#B4B8C5]'}`}
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Annual
            </span>
            {isAnnual && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-3 py-1 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E] 
                         text-white text-sm font-semibold"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Save 17%
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${plan.highlighted ? 'md:-mt-8' : ''}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full 
                              bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white text-sm font-semibold"
                     style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Most Popular
                </div>
              )}
              
              <div className={`glass-card rounded-3xl p-8 h-full ${
                plan.highlighted 
                  ? 'ring-2 ring-[#00D9FF] shadow-[0_0_80px_rgba(0,217,255,0.2)]' 
                  : ''
              }`}>
                {/* Plan Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden">
                      <img src={plan.icon} alt={plan.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {plan.name}
                    </h3>
                  </div>
                  <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white" 
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      ${isAnnual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      /{isAnnual ? 'year' : 'month'}
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-[#B4B8C5] mt-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      ${(plan.price.annual / 12).toFixed(0)}/month billed annually
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                    flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full py-6 text-lg font-semibold transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] text-white'
                      : 'glass-card border-white/20 hover:bg-white/10 text-white'
                  }`}
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {plan.highlighted && <Zap className="mr-2 h-5 w-5" />}
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            All plans include a 14-day free trial. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
