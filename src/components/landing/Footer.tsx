import { motion } from 'framer-motion';
import { useState } from 'react';
import { Twitter, Linkedin, Github, Youtube, Mail, Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerLinks = {
  product: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'API', href: '/api' },
    { label: 'Integrations', href: '/integrations' },
    { label: 'Changelog', href: '/changelog' }
  ],
  resources: [
    { label: 'Documentation', href: '/documentation' },
    { label: 'Tutorials', href: '/tutorials' },
    { label: 'Blog', href: '/blog' },
    { label: 'Community', href: '/community' },
    { label: 'Support', href: '/support' }
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press Kit', href: '/press-kit' },
    { label: 'Contact', href: '/contact' },
    { label: 'Partners', href: '/partners' }
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'GDPR', href: '/gdpr' },
    { label: 'Licenses', href: '/licenses' }
  ]
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Youtube, href: '#', label: 'YouTube' }
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="relative bg-[#0A0E1A] border-t border-white/10">
      {/* Background Visual */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#00D9FF] rounded-full blur-[200px] opacity-10" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FF006E] rounded-full blur-[200px] opacity-10" />
      </div>
      
      {/* Main Footer Content */}
      <div className="relative max-w-[1400px] mx-auto px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                            flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                AI Studio
              </span>
            </Link>
            <p className="text-[#B4B8C5] mb-6 leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              The all-in-one AI content generation platform for creators, marketers, and businesses.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-lg glass-card flex items-center justify-center 
                             text-[#B4B8C5] hover:text-white transition-all duration-300
                             hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#B4B8C5] hover:text-white transition-colors"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#B4B8C5] hover:text-white transition-colors"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#B4B8C5] hover:text-white transition-colors"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-[#B4B8C5] hover:text-white transition-colors"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-8 mb-12 relative overflow-hidden"
        >
          {/* Newsletter Background Image */}
          <div className="absolute inset-0 opacity-10">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80" 
              alt="AI Background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E1A] via-[#0A0E1A]/90 to-[#0A0E1A]" />
          
          <div className="relative max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
              Stay Updated
            </h3>
            <p className="text-[#B4B8C5] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Get the latest AI insights, product updates, and exclusive content delivered to your inbox
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3 max-w-md mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white 
                           placeholder:text-[#6B7280] focus:outline-none focus:border-[#00D9FF]
                           transition-colors"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  required
                  disabled={isSuccess}
                />
                {isSuccess && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 
                             bg-gradient-to-br from-[#00D9FF] to-[#FF006E] rounded-full 
                             flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </div>
              <button
                type="submit"
                disabled={isSuccess}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00D9FF] to-[#FF006E] 
                         text-white font-semibold hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] 
                         transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {isSuccess ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10">
          <p className="text-[#6B7280] text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            © 2024 AI Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#6B7280] hover:text-white text-sm transition-colors"
               style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Status
            </a>
            <a href="#" className="text-[#6B7280] hover:text-white text-sm transition-colors"
               style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Security
            </a>
            <a href="#" className="text-[#6B7280] hover:text-white text-sm transition-colors"
               style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
