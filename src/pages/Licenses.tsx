import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { FileText } from 'lucide-react';

const licenses = [
  {
    name: 'React',
    version: '18.2.0',
    license: 'MIT',
    url: 'https://github.com/facebook/react'
  },
  {
    name: 'Framer Motion',
    version: '10.16.0',
    license: 'MIT',
    url: 'https://github.com/framer/motion'
  },
  {
    name: 'Tailwind CSS',
    version: '3.3.0',
    license: 'MIT',
    url: 'https://github.com/tailwindlabs/tailwindcss'
  },
  {
    name: 'Lucide React',
    version: '0.294.0',
    license: 'ISC',
    url: 'https://github.com/lucide-icons/lucide'
  },
  {
    name: 'Radix UI',
    version: '1.0.0',
    license: 'MIT',
    url: 'https://github.com/radix-ui/primitives'
  },
  {
    name: 'React Router',
    version: '6.20.0',
    license: 'MIT',
    url: 'https://github.com/remix-run/react-router'
  }
];

export default function Licenses() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-10 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-6xl font-extrabold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Open Source <span className="text-gradient-cyan-magenta">Licenses</span>
            </h1>
            <p className="text-xl text-[#B4B8C5]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              AI Studio is built with amazing open source software
            </p>
          </motion.div>
        </div>
      </section>

      {/* Licenses List */}
      <section className="py-10 px-20">
        <div className="max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="space-y-4">
              {licenses.map((lib, index) => (
                <motion.a
                  key={index}
                  href={lib.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {lib.name}
                    </h3>
                    <p className="text-[#6B7280] text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                      v{lib.version}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#00D9FF]/20 text-[#00D9FF] text-sm font-semibold"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {lib.license}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-[#6B7280]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              We are grateful to the open source community for making these projects available.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
