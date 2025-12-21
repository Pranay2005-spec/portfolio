import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const textVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const stats = [
    { number: '03+', label: 'Years Experience', japanese: '経験年数' },
    { number: '50+', label: 'Projects Completed', japanese: 'プロジェクト' },
    { number: '30+', label: 'Happy Clients', japanese: '幸せな顧客' },
    { number: '∞', label: 'Lines of Code', japanese: 'コード行' },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="min-h-screen py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-japanese text-2xl">01</span>
          <div className="h-[1px] w-24 bg-accent" />
          <span className="text-xs tracking-[0.3em] text-muted uppercase">
            About Me / 私について
          </span>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-dark via-dark to-accent/20 relative overflow-hidden">
              {/* Placeholder for image - replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[20vw] lg:text-[10vw] font-japanese text-light/5">
                  写真
                </span>
              </div>
              
              {/* Image overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
              
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-accent" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-accent" />
            </div>

            {/* Floating label */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-accent px-6 py-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              <span className="text-dark font-bold text-sm tracking-widest">
                DEVELOPER
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Text */}
          <div className="flex flex-col justify-center">
            <div className="overflow-hidden">
              <motion.h2
                className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8"
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                Crafting Digital
                <br />
                <span className="text-stroke">Experiences</span>
                <br />
                <span className="text-accent font-japanese text-3xl">
                  デジタル体験
                </span>
              </motion.h2>
            </div>

            <motion.p
              className="text-muted text-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              I'm a passionate Full Stack Developer specializing in the MERN stack. 
              With a keen eye for design and a love for clean code, I create 
              seamless web experiences that blend aesthetics with functionality.
            </motion.p>

            <motion.p
              className="text-muted leading-relaxed mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              My journey in development started with curiosity and evolved into 
              a profession. I believe in continuous learning and pushing the 
              boundaries of what's possible on the web. Every project is an 
              opportunity to create something meaningful.
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="border-l border-light/10 pl-4"
                >
                  <motion.span
                    className="text-3xl md:text-4xl font-light text-accent"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {stat.number}
                  </motion.span>
                  <p className="text-xs text-muted mt-2 tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-xs text-light/30 font-japanese mt-1">
                    {stat.japanese}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;