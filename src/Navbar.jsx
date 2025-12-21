import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onMouseEnter, onMouseLeave }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home', japanese: 'ホーム' },
    { name: 'About', href: '#about', japanese: '約' },
    { name: 'Skills', href: '#skills', japanese: 'スキル' },
    { name: 'Projects', href: '#projects', japanese: 'プロジェクト' },
    { name: 'Contact', href: '#contact', japanese: '連絡先' },
  ];

  const menuVariants = {
    closed: {
      clipPath: 'circle(0% at calc(100% - 40px) 40px)',
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      },
    },
    open: {
      clipPath: 'circle(150% at calc(100% - 40px) 40px)',
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const itemVariants = {
    closed: { x: 50, opacity: 0 },
    open: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
  };

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center transition-all duration-500 ${
          scrolled ? 'bg-dark/80 backdrop-blur-md' : ''
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Logo */}
        <motion.a
          href="#home"
          className="text-2xl font-light tracking-tighter z-50"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-accent">P</span>M
          <span className="text-xs text-muted ml-2 hidden md:inline">
            / 開発者
          </span>
        </motion.a>

        {/* Time Display */}
        <div className="hidden md:flex items-center gap-8 text-xs text-muted tracking-widest">
          <span>Maharashtra, IN</span>
          <span>{time.toLocaleTimeString('en-US', { hour12: false })}</span>
        </div>

        {/* Menu Button */}
        <motion.button
          className="z-50 flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <motion.span
            className="w-8 h-[2px] bg-light block"
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 8 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-8 h-[2px] bg-light block"
            animate={{
              opacity: isOpen ? 0 : 1,
              x: isOpen ? 20 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-8 h-[2px] bg-light block"
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -8 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </motion.nav>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-dark z-40 flex items-center justify-center"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-[1px] w-full bg-light"
                  style={{ top: `${(i + 1) * 10}%` }}
                />
              ))}
            </div>

            {/* Menu Items */}
            <nav className="flex flex-col items-center gap-4">
              {menuItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="group relative text-5xl md:text-7xl font-light tracking-tight"
                  variants={itemVariants}
                  custom={i}
                  initial="closed"
                  animate="open"
                  onClick={(e) => handleClick(e, item.href)}
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  <span className="text-stroke transition-all duration-300 group-hover:text-light">
                    {item.name}
                  </span>
                  <span className="absolute -right-20 top-1/2 -translate-y-1/2 text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.japanese}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Menu Footer */}
            <motion.div
              className="absolute bottom-10 left-10 right-10 flex justify-between text-xs text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex gap-8">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="line-animation"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  GITHUB
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="line-animation"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  LINKEDIN
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="line-animation"
                  onMouseEnter={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                >
                  TWITTER
                </a>
              </div>
              <span>© 2024</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;