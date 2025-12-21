import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = ({ onMouseEnter, onMouseLeave }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const titleVariants = {
    hidden: { y: 200, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        delay: i * 0.1,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1.5,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Elements */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-5"
        style={{ y }}
      >
        <span className="text-[40vw] font-bold text-light select-none">
          開発
        </span>
      </motion.div>

      {/* Decorative Lines */}
      <motion.div
        className="absolute top-1/4 left-0 w-full h-[1px] bg-light/10 origin-left"
        variants={lineVariants}
        initial="hidden"
        animate="visible"
      />
      <motion.div
        className="absolute top-3/4 left-0 w-full h-[1px] bg-light/10 origin-right"
        variants={lineVariants}
        initial="hidden"
        animate="visible"
      />

      {/* Main Content */}
      <motion.div className="relative z-10 text-center px-6" style={{ opacity }}>
        {/* Subtitle */}
        <div className="overflow-hidden mb-4">
          <motion.p
            className="text-sm md:text-base tracking-[0.3em] text-muted uppercase"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            Full Stack Developer
          </motion.p>
        </div>

        {/* Main Title */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-[12vw] md:text-[10vw] font-light leading-none tracking-tighter"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            PRANAY
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            className="text-[12vw] md:text-[10vw] font-light leading-none tracking-tighter text-stroke"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          >
            MACHERLA
          </motion.h1>
        </div>

        {/* Japanese Text */}
        <div className="overflow-hidden mt-6">
          <motion.p
            className="text-2xl md:text-4xl font-japanese text-accent"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            フルスタック開発者
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-xs tracking-[0.2em] text-muted uppercase">
            Scroll
          </span>
          <motion.div
            className="w-[1px] h-16 bg-gradient-to-b from-accent to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <motion.div
        className="absolute top-10 left-10 text-xs text-muted tracking-widest"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div>MERN STACK</div>
        <div className="text-accent mt-1">• DEVELOPER</div>
      </motion.div>

      <motion.div
        className="absolute top-10 right-10 text-xs text-muted tracking-widest text-right"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div>BASED IN</div>
        <div className="text-accent mt-1">INDIA •</div>
      </motion.div>
    </section>
  );
};

export default Hero;