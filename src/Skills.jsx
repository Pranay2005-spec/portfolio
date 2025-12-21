import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Skills = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const skills = [
    {
      category: 'Frontend',
      japanese: 'フロントエンド',
      items: [
        { name: <h4 className='text-black'>React.js</h4>, level: 95 },
        { name: <h4 className='text-black'>Next.js</h4>, level: 88 },
        { name: <h4 className='text-black'>Tailwind CSS</h4>, level: 92 },
        { name: <h4 className='text-black'>GitHub</h4>, level: 80 },
      ],
    },
    {
      category: 'Backend',
      japanese: 'バックエンド',
      items: [
        { name: <h4 className='text-black'>Node.js</h4>, level: 90 },
        { name: <h4 className='text-black'>Express.js</h4>, level: 88 },
        { name: <h4 className='text-black'>Mongo DB</h4>, level: 85 },
        { name: <h4 className='text-black'>JAVA</h4>, level: 85 },
      ],
    },
    {
      category: 'Tools & Others',
      japanese: 'ツール',
      items: [
        { name: <h4 className='text-black'>Git/Github</h4>, level: 92 },
        { name: <h4 className='text-black'>Docker</h4>, level: 70 },
        { name: <h4 className='text-black'>AWS</h4>, level: 65 },
        { name: <h4 className='text-black'>FIGMA</h4>, level: 80 },
      ],
    },
  ];

  const marqueeItems = [
    'REACT', '•', 'NODE', '•', 'MONGODB', '•', 'EXPRESS', '•',
    'TYPESCRIPT', '•', 'TAILWIND', '•', 'NEXT.JS', '•', 'GRAPHQL', '•',
  ];

  return (
    <section
      id="skills"
      ref={containerRef}
      className="min-h-screen py-32 overflow-hidden"
    >
      {/* Marquee */}
      <div className="relative py-8 border-y border-light/10 overflow-hidden mb-24">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={index}
              className={`text-6xl md:text-8xl font-light mx-4 ${
                item === '•' ? 'text-accent' : 'text-stroke'
              }`}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-japanese text-2xl">02</span>
          <div className="h-[1px] w-24 bg-accent" />
          <span className="text-xs tracking-[0.3em] text-muted uppercase">
            Skills & Expertise / スキル
          </span>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              className="border border-light/10 p-8 hover:border-accent/50 transition-colors duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: groupIndex * 0.2 }}
            >
              {/* Category Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-light mb-2">
                  {skillGroup.category}
                </h3>
                <span className="text-sm text-accent font-japanese">
                  {skillGroup.japanese}
                </span>
              </div>

              {/* Skill Items */}
              <div className="space-y-6">
                {skillGroup.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: groupIndex * 0.2 + skillIndex * 0.1,
                    }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-light/80">{skill.name}</span>
                      <span className="text-xs text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-[2px] bg-light/10 relative overflow-hidden">
                      <motion.div
                        className="absolute top-0 left-0 h-full bg-accent"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: groupIndex * 0.2 + skillIndex * 0.1 + 0.5,
                          ease: [0.76, 0, 0.24, 1],
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* MERN Stack Highlight */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-muted text-sm tracking-widest mb-4">
            SPECIALIZED IN
          </p>
          <h3 className="text-5xl md:text-7xl font-light">
            <span className="text-accent">M</span>ongoDB ·{' '}
            <span className="text-accent">E</span>xpress ·{' '}
            <span className="text-accent">R</span>eact ·{' '}
            <span className="text-accent">N</span>ode
          </h3>
          <p className="text-accent font-japanese text-2xl mt-4">
            フルスタック開発
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;