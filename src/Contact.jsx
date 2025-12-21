import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const Contact = ({ onMouseEnter, onMouseLeave }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com', japanese: 'ギットハブ' },
    { name: 'LinkedIn', url: 'https://linkedin.com', japanese: 'リンクトイン' },
    { name: 'Twitter', url: 'https://twitter.com', japanese: 'ツイッター' },
    { name: 'Instagram', url: 'https://instagram.com', japanese: 'インスタグラム' },
  ];

  return (
    <section
      id="contact"
      ref={containerRef}
      className="min-h-screen py-32 px-6 md:px-12 lg:px-24 relative"
    >
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <span className="text-[30vw] font-bold text-light">連絡</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-japanese text-2xl">04</span>
          <div className="h-[1px] w-24 bg-accent" />
          <span className="text-xs tracking-[0.3em] text-muted uppercase">
            Get in Touch / 連絡する
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-7xl font-light leading-tight mb-8">
              Let's Work
              <br />
              <span className="text-stroke">Together</span>
            </h2>

            <p className="text-accent font-japanese text-2xl mb-8">
              一緒に働きましょう
            </p>

            <p className="text-muted text-lg leading-relaxed mb-12">
              Have a project in mind or just want to say hello? Feel free to
              reach out. I'm always excited to collaborate on interesting
              projects and bring creative ideas to life.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <span className="text-accent">✉</span>
                <a
                  href="lmacherla123@gmail.com"
                  className="text-light hover:text-accent transition-colors line-animation"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  lmacherla123@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-accent">📍</span>
                <span className="text-muted">Maharshtra, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  <span className="text-sm text-light group-hover:text-accent transition-colors line-animation">
                    {link.name}
                  </span>
                  <span className="text-xs text-muted font-japanese opacity-0 group-hover:opacity-100 transition-opacity">
                    {link.japanese}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="w-full bg-transparent border-b border-light/20 py-4 text-light placeholder-transparent focus:border-accent outline-none transition-colors peer"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                />
                <label className="absolute left-0 top-4 text-muted text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Your Name / お名前
                </label>
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder=" "
                  className="w-full bg-transparent border-b border-light/20 py-4 text-light placeholder-transparent focus:border-accent outline-none transition-colors peer"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                />
                <label className="absolute left-0 top-4 text-muted text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Email Address / メールアドレス
                </label>
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-light/20 py-4 text-light placeholder-transparent focus:border-accent outline-none transition-colors resize-none peer"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                />
                <label className="absolute left-0 top-4 text-muted text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Your Message / メッセージ
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full py-6 border border-light/20 hover:border-accent overflow-hidden transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
              >
                <motion.div
                  className="absolute inset-0 bg-accent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 text-sm tracking-widest uppercase group-hover:text-dark transition-colors">
                  {isSubmitting
                    ? 'Sending...'
                    : submitted
                    ? 'Message Sent! ✓'
                    : 'Send Message / 送信'}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          className="mt-32 pt-12 border-t border-light/10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <span className="text-3xl font-light">
                <span className="text-accent">P</span>M
              </span>
              <span className="text-muted font-japanese">開発者</span>
            </div>

            <p className="text-muted text-sm">
              © 2024 Pranay Macherla. All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-sm text-muted">
              <span>Made with</span>
              <motion.span
                className="text-accent"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                ♥
              </motion.span>
              <span>in India</span>
            </div>
          </div>

          {/* Scroll to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 border border-light/20 hover:border-accent flex items-center justify-center transition-colors group"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            <motion.span
              className="text-light group-hover:text-accent transition-colors"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ↑
            </motion.span>
          </motion.button>
        </motion.footer>
      </div>
    </section>
  );
};

export default Contact;