import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const Projects = ({ onMouseEnter, onMouseLeave }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  const projects = [
    {
      id: 1,
      title: 'Aura Streams',
      japanese: 'オーラストリーム',
      category: 'Full Stack Application',
      description:
        'A modern streaming platform built with MERN stack featuring real-time chat, video streaming, and user authentication.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'AWS'],
      image: '/project1.jpg',
      link: '#',
      year: '2024',
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      japanese: 'Eコマース',
      category: 'Web Application',
      description:
        'Full-featured e-commerce solution with payment integration, inventory management, and analytics dashboard.',
      tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Prisma'],
      image: '/project2.jpg',
      link: '#',
      year: '2024',
    },
    {
      id: 3,
      title: 'Task Management System',
      japanese: 'タスク管理',
      category: 'SaaS Product',
      description:
        'Collaborative project management tool with real-time updates, team collaboration, and advanced analytics.',
      tech: ['React', 'GraphQL', 'MongoDB', 'Docker'],
      image: '/project3.jpg',
      link: '#',
      year: '2023',
    },
    {
      id: 4,
      title: 'Social Media Dashboard',
      japanese: 'ソーシャルメディア',
      category: 'Analytics Platform',
      description:
        'Comprehensive social media management and analytics platform with AI-powered insights.',
      tech: ['React', 'Python', 'TensorFlow', 'Redis'],
      image: '/project4.jpg',
      link: '#',
      year: '2023',
    },
  ];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-japanese text-2xl">03</span>
          <div className="h-[1px] w-24 bg-accent" />
          <span className="text-xs tracking-[0.3em] text-muted uppercase">
            Selected Works / 作品
          </span>
        </motion.div>

        {/* Section Title */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-5xl md:text-7xl font-light leading-tight">
            Featured
            <br />
            <span className="text-stroke">Projects</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Scroll Projects */}
      <motion.div className="relative" style={{ x }}>
        <div className="flex gap-8 pl-6 md:pl-24">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="group relative w-[80vw] md:w-[60vw] lg:w-[45vw] flex-shrink-0"
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
            >
              {/* Project Image */}
              <div className="aspect-[16/10] bg-gradient-to-br from-dark via-dark to-accent/20 relative overflow-hidden mb-6">
                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[15vw] md:text-[8vw] font-japanese text-light/5">
                    {project.japanese}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500" />

                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-light/0 group-hover:border-accent transition-colors duration-500" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-light/0 group-hover:border-accent transition-colors duration-500" />

                {/* View Project Button */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <a
                    href={project.link}
                    className="bg-light text-dark px-8 py-4 text-sm tracking-widest uppercase hover:bg-accent transition-colors duration-300"
                  >
                    View Project
                  </a>
                </motion.div>

                {/* Year badge */}
                <div className="absolute top-4 right-4 bg-dark/80 px-3 py-1">
                  <span className="text-xs text-accent">{project.year}</span>
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs text-accent tracking-widest uppercase">
                    {project.category}
                  </span>
                  <span className="text-xs text-muted font-japanese">
                    {project.japanese}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-light group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed max-w-md">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 border border-light/20 text-light/60 hover:border-accent hover:text-accent transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Number */}
              <div className="absolute -top-8 -left-4 text-8xl font-light text-light/5">
                0{index + 1}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      {/* View All Link */}
      <motion.div
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mt-24"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1 }}
      >
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 group"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <span className="text-lg text-light group-hover:text-accent transition-colors duration-300">
            View All Projects on GitHub
          </span>
          <motion.span
            className="text-accent"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            →
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
};

export default Projects;