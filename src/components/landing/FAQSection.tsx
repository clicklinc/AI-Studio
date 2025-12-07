import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What types of content can I create with AI Studio?',
    answer: 'AI Studio supports all major content types including videos (up to 8K resolution), images (photorealistic and artistic styles), audio (music, voiceovers, sound effects), and text (articles, scripts, copy). You can create content for marketing, education, entertainment, and business purposes.'
  },
  {
    question: 'How does the pricing work?',
    answer: 'We offer three flexible plans: Starter ($29/month), Professional ($99/month), and Enterprise ($299/month). Each plan includes a specific number of generations per month. Annual billing saves you 17%. All plans come with a 14-day free trial, no credit card required.'
  },
  {
    question: 'What AI models do you use?',
    answer: 'We integrate the latest AI models including GPT-4 for text, DALL-E 3 and Stable Diffusion for images, Runway ML for video, and ElevenLabs for audio. Our platform automatically selects the best model for your specific use case to ensure optimal quality.'
  },
  {
    question: 'Can I use the generated content commercially?',
    answer: 'Yes! All content generated through AI Studio is yours to use commercially. You retain full rights to your creations. Our Professional and Enterprise plans include additional licensing options for white-label and resale purposes.'
  },
  {
    question: 'How long does it take to generate content?',
    answer: 'Most content is generated in under 30 seconds. Simple images and text typically take 5-10 seconds, while complex videos may take up to 2 minutes. Our infrastructure is optimized for speed without compromising quality.'
  },
  {
    question: 'Do you offer API access?',
    answer: 'Yes, API access is included in our Professional and Enterprise plans. Our RESTful API allows you to integrate AI Studio\'s capabilities directly into your applications and workflows. Full documentation and SDKs are provided.'
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'Starter plans include email support with 24-hour response time. Professional plans get priority support with 4-hour response time. Enterprise customers receive dedicated support with a guaranteed SLA, plus training and onboarding assistance.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use bank-level encryption (AES-256) for all data at rest and in transit. We\'re SOC 2 Type II certified and GDPR compliant. Your content and prompts are never used to train AI models without explicit permission.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-32 px-20 bg-[#0A0E1A] overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8B5CF6] rounded-full blur-[300px] opacity-10" />
      </div>
      
      <div className="relative max-w-[900px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
            Frequently Asked <span className="text-gradient-cyan-magenta">Questions</span>
          </h2>
          <p className="text-xl text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Everything you need to know about AI Studio
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left 
                         hover:bg-white/5 transition-colors duration-300"
              >
                <span className="text-lg font-semibold text-white pr-8" 
                      style={{ fontFamily: 'Syne, sans-serif' }}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-6 h-6 text-[#00D9FF]" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-[#B4B8C5] leading-relaxed" 
                         style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#B4B8C5] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Still have questions?
          </p>
          <button className="px-6 py-3 rounded-xl glass-card border-white/20 text-white font-semibold
                           hover:bg-white/10 transition-all duration-300"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Contact Support
          </button>
        </motion.div>
      </div>
    </section>
  );
}
