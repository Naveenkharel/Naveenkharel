import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './ProjectsOverlay.css';

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A responsive personal portfolio built with React, Framer Motion, and a custom neon UI. Features animated overlays for About, Skills, Contact, and Projects.',
    tech: ['React', 'Framer Motion', 'CSS'],
    github: 'https://github.com/naveenkharel',
    live: '#',
  },
  {
    title: 'Contact Form API',
    description:
      'A Node.js + Express backend that accepts contact form submissions and stores them in MongoDB. Validated with Yup on the frontend.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/naveenkharel',
    live: null,
  },
  {
    title: 'Skills Dashboard',
    description:
      'An interactive skills showcase with horizontally scrollable neon cards and icon-based tech stack display.',
    tech: ['React', 'CSS', 'React Icons'],
    github: 'https://github.com/naveenkharel',
    live: null,
  },
  {
    title: 'C++ Problem Solver',
    description:
      'A collection of data structure and algorithm solutions written in C++ for practice and competitive programming.',
    tech: ['C++', 'DSA'],
    github: 'https://github.com/naveenkharel',
    live: null,
  },
];

const ProjectsOverlay = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="overlay-box projects-overlay-box"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <button className="overlay-close-button" onClick={onClose}>
              ×
            </button>
            <h2 className="overlay-title">My Projects</h2>

            <div className="projects-scroll-container">
              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    className="project-card"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-tech">
                      {project.tech.map((t, i) => (
                        <span key={i} className="tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaExternalLinkAlt /> Live
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectsOverlay;