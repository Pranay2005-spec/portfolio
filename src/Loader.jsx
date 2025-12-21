import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  const containerVariants = {
    exit: {
      y: '-100%',
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.2,
      },
    },
  };

  const textVariants = {
    initial: { y: 100, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      },
    },
    exit: {
      y: -50,
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const lineVariants = {
    initial: { scaleX: 0 },
    animate: {
      scaleX: 1,
      transition: {
        duration: 2,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const counterVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-dark z-[9999] flex flex-col items-center justify-center"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Japanese aesthetic lines */}
      <div className="absolute top-1/4 left-0 w-full px-20">
        <motion.div
          className="h-[1px] bg-light/20 origin-left"
          variants={lineVariants}
          initial="initial"
          animate="animate"
        />
      </div>

      {/* Main loader content */}
      <div className="overflow-hidden">
        <motion.h1
          className="text-6xl md:text-8xl font-light tracking-tighter"
          variants={textVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <span className="font-japanese text-4xl md:text-6xl text-accent mr-4">
            開発者
          </span>
          PM
        </motion.h1>
      </div>

      {/* Subtitle */}
      <div className="overflow-hidden mt-4">
        <motion.p
          className="text-muted text-sm tracking-[0.3em] uppercase"
          variants={textVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          Full Stack Developer
        </motion.p>
      </div>

      {/* Loading bar */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48">
        <motion.div
          className="h-[2px] bg-accent origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
        <motion.p
          className="text-xs text-muted mt-4 text-center tracking-widest"
          variants={counterVariants}
          initial="initial"
          animate="animate"
        >
          LOADING EXPERIENCE
        </motion.p>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 right-10 text-xs text-muted tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        2024 — PORTFOLIO
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 text-xs text-muted tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        PRANAY MACHERLA
      </motion.div>
    </motion.div>
  );
};

export default Loader;