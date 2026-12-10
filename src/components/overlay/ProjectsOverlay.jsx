import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './ProjectsOverlay.css';

const projects = [
  {
    title: 'Dynamic Bandwidth Allocation',
    description: 'A Linux environment-based access point system that intelligently allocates bandwidth according to user demand, ensuring fairness across the network. It uses Scapy for packet sniffing, Flask for the dashboard, and machine learning to optimize satisfaction rates.',
    tech: ['Python', 'Flask', 'Scapy', 'Machine Learning', 'Linux'],
    github: 'https://github.com/Naveenkharel/dynamic-allocation',
    live: null,
  },
  {
    title: 'SHIELD: MARL DDoS Detection',
    description: 'A Multi-Agent Reinforcement Learning (MARL) based DDoS attack detection and prevention system. Simulated in NS-3 to test the effectiveness of the defense mechanisms against complex network attacks.',
    tech: ['Python', 'NS-3', 'MARL', 'Cybersecurity'],
    github: 'https://github.com/Naveenkharel/SHIELD',
    live: null,
  },
  {
    title: 'Vending Machine (Seed Dispenser)',
    description: 'An embedded system and web interface for a smart seed dispenser. Utilizes a Mega 2560 board for hardware control, integrated with a React frontend and backend for seamless inventory and transaction management.',
    tech: ['React', 'Embedded Systems', 'Arduino Mega', 'Node.js'],
    github: 'https://github.com/Naveenkharel/vending-software',
    live: 'https://vending-machine-jdgm.onrender.com/',
  },
  {
    title: 'NSL: Hand Sign Recognition',
    description: 'A custom machine learning model trained on a self-prepared dataset to recognize specific hand signs (currently focusing on "k", "kha", and "yes/no"). Demonstrates end-to-end dataset creation and model training.',
    tech: ['Python', 'Machine Learning', 'Computer Vision'],
    github: 'https://github.com/Naveenkharel/NSL',
    live: null,
  },
  {
    title: 'Mini Ray Tracing Engine',
    description: 'A lightweight 3D rendering engine built from scratch in C++. It uses ray tracing algorithms to generate realistic lighting, shadows, and reflections, demonstrating core computer graphics principles.',
    tech: ['C++', 'Computer Graphics', 'Algorithms'],
    github: 'https://github.com/Naveenkharel/MiniRayTracingEngine',
    live: null,
  },
  {
    title: 'Flask MySQL CI/CD Pipeline',
    description: 'A backend project demonstrating a complete CI/CD pipeline for a Flask application integrated with a MySQL database. Features automated testing and deployment workflows.',
    tech: ['Python', 'Flask', 'MySQL', 'CI/CD'],
    github: 'https://github.com/Naveenkharel/flask-mysql-cicd-pipeline',
    live: null,
  }
];

const ProjectsOverlay = ({ isOpen, onClose }) => {
  useOverlayLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="overlay-box projects-overlay-box"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="overlay-close-button" onClick={onClose}>×</button>
            <h2 className="overlay-title">My Projects</h2>

            <div className="projects-scroll-container">
              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    className="project-card"
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-tech">
                      {project.tech.map((t, i) => (
                        <span key={i} className="tech-tag">{t}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link live-link">
                          <FaExternalLinkAlt /> Live Demo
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