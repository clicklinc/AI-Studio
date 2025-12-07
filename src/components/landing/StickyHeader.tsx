import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Tools', href: '/tools' },
  { label: 'API', href: '/api' }
];

export default function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const headerOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const headerBlur = useTransform(scrollY, [0, 100], [0, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: isScrolled ? 'rgba(10, 14, 26, 0.8)' : 'transparent',
        }}
      >
        <motion.div
          style={{
            backdropFilter: isScrolled ? `blur(${headerBlur}px)` : 'none',
          }}
          className="border-b border-white/10"
        >
          <div className="max-w-[1400px] mx-auto px-8 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link to="/">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#FF006E] 
                                flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                    AI Studio
                  </span>
                </motion.div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                {navLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                  >
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-[#B4B8C5] hover:text-white transition-colors font-medium"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                ))}
              </nav>

              {/* Desktop CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden md:flex items-center gap-4"
              >
                <Link to="/signin">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/10"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Sign In
                </Button>
              </Link>
                <Link to="/signup">
                  <Button
                    className="bg-gradient-to-r from-[#00D9FF] to-[#FF006E] hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] 
                             transition-all duration-300 text-white font-semibold"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Get Started
                  </Button>
                </Link>
              </motion.div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-white p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-[73px] left-0 right-0 z-40 md:hidden glass-card border-b border-white/10"
        >
          <nav className="flex flex-col p-6 space-y-4">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#B4B8C5] hover:text-white transition-colors font-medium py-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-white/10">
              <Link to="/signin">
                <Button
                  variant="ghost"
                  className="w-full text-white hover:bg-white/10"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button
                  className="w-full bg-gradient-to-r from-[#00D9FF] to-[#FF006E] text-white font-semibold"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </>
  );
}
