import { motion } from 'framer-motion';
import StickyHeader from '@/components/landing/StickyHeader';
import Footer from '@/components/landing/Footer';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Future of AI Content Creation',
    excerpt: 'Explore how AI is revolutionizing the way we create content and what it means for creators worldwide.',
    author: 'Sarah Chen',
    date: 'January 15, 2024',
    category: 'Industry',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
  },
  {
    title: 'Introducing 8K Video Generation',
    excerpt: 'We\'re excited to announce support for 8K resolution in our video generation pipeline.',
    author: 'Marcus Rodriguez',
    date: 'January 10, 2024',
    category: 'Product',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80'
  },
  {
    title: '10 Tips for Better AI Prompts',
    excerpt: 'Master the art of prompt engineering with these proven techniques for better results.',
    author: 'Emily Watson',
    date: 'January 5, 2024',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'
  },
  {
    title: 'How We Built Our Voice Cloning Feature',
    excerpt: 'A deep dive into the technology behind our new voice cloning capabilities.',
    author: 'David Kim',
    date: 'December 28, 2023',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800&q=80'
  },
  {
    title: 'AI Studio for Marketing Teams',
    excerpt: 'How marketing teams are using AI Studio to 10x their content output.',
    author: 'Sarah Chen',
    date: 'December 20, 2023',
    category: 'Case Study',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
  },
  {
    title: 'Security Best Practices for AI APIs',
    excerpt: 'Learn how to securely integrate AI APIs into your applications.',
    author: 'Marcus Rodriguez',
    date: 'December 15, 2023',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80'
  }
];

export default function Blog() {
  return (
    <div className="w-full min-h-screen bg-[#0A0E1A] noise-overlay">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-20">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            <span className="text-gradient-cyan-magenta">Blog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[#B4B8C5]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Insights, tutorials, and updates from the AI Studio team
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden cursor-pointer group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-12 flex flex-col justify-center">
                <span className="px-3 py-1 rounded-full bg-[#00D9FF]/20 text-[#00D9FF] text-sm font-semibold w-fit mb-4"
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  Featured
                </span>
                <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {blogPosts[0].title}
                </h2>
                <p className="text-[#B4B8C5] mb-6 text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-[#6B7280]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {blogPosts[0].author}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {blogPosts[0].date}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-10 px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold"
                        style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00D9FF] transition-colors"
                      style={{ fontFamily: 'Syne, sans-serif' }}>
                    {post.title}
                  </h3>
                  <p className="text-[#B4B8C5] mb-4 line-clamp-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[#6B7280]"
                       style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-10 px-20">
        <div className="text-center">
          <button className="px-8 py-4 rounded-xl glass-card border-white/20 text-white font-semibold
                           hover:bg-white/10 transition-all duration-300 flex items-center gap-2 mx-auto"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Load More Articles
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
