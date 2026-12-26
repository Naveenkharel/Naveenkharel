import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './ProjectsOverlay.css';

const projects = [
  {
    title: 'Dynamic Bandwidth Allocation in Shared Networks',
    role: 'Team of 4 · Led algorithm design',
    description: 'Linux access-point system that classifies per-device traffic and allocates downlink and uplink bandwidth by demand, then enforces those limits at the kernel.',
    outcomes: [
      'Five-device evaluation: 0.92 average satisfaction with the system versus 0.82 without it.',
      'Enforced per-device limits with Linux tc (HTB, FQ-CoDel); Flask dashboard compares demand, allocated and enforced bandwidth.',
      'Trained per-device Random Forest classifiers with SMOTE to predict idle, low, medium and high demand.',
    ],
    tech: ['Python', 'Scapy', 'Linux tc', 'Flask', 'scikit-learn'],
    github: 'https://github.com/Naveenkharel/dynamic-allocation',
    live: null,
  },
  {
    title: 'SHIELD: Multi-Agent RL DDoS Defence',
    role: 'Team of 4 · ns-3 simulation and QMIX defence',
    description: 'Decentralised, label-free DDoS detection and mitigation system with reinforcement-learning router agents trained and evaluated in ns-3.',
    outcomes: [
      'Only 16% of attack traffic reached the victim (91% with no defence), with 1.9% false positives and 94.6% legitimate traffic preserved.',
      '14 QMIX router agents learn defence policies without attack labels; SHAP explains individual router decisions.',
      'Live Flask dashboard runs undefended and protected topologies side by side with 100 ms telemetry.',
    ],
    tech: ['Python', 'PyTorch', 'ns-3', 'QMIX', 'SHAP', 'Flask'],
    github: 'https://github.com/Naveenkharel/SHIELD',
    live: null,
  },
  {
    title: 'Smart Seed Vending Machine',
    role: 'Built React frontend, Node.js/Firebase backend and Arduino firmware',
    description: 'Smart seed dispenser and ordering platform that lets farmers reserve and pay for seeds without repeated trips to government offices.',
    outcomes: [
      'Won an NPR 100,000 grant — the only funded project in the department.',
      'Implemented real-time Firebase inventory sync, order handling and eSewa payment integration.',
      'Connected Arduino Mega 2560 + ESP8266 hardware by mirroring Firebase RTDB writes into Firestore for the web app.',
    ],
    tech: ['React', 'Node.js', 'Firebase', 'Arduino Mega 2560', 'ESP8266', 'eSewa'],
    github: 'https://github.com/Naveenkharel/vending-software',
    live: 'https://vending-machine-jdgm.onrender.com/',
  },
  {
    title: 'NSL: Nepali Sign Language Recognition',
    role: 'Individual project · Dataset, ML pipeline and real-time app',
    description: 'Real-time webcam recognizer for Nepali Sign Language that uses hand and face landmarks to classify characters and gestures.',
    outcomes: [
      'Collected and labelled the entire dataset from scratch for क, ख and yes/no gestures.',
      'MediaPipe Hands and Face Mesh landmarks feed scikit-learn classifiers for live frame-by-frame inference.',
      'Packaged trained models, scalers and label encoders into a webcam application.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn'],
    github: 'https://github.com/Naveenkharel/NSL',
    live: null,
  },
  {
    title: 'Mini Ray Tracing Engine',
    role: 'Individual project · C++ rendering engine from scratch',
    description: 'Path-tracing renderer written from scratch in C++ with no graphics libraries, tracing rays against spheres to produce images.',
    outcomes: [
      'Renders a 600×400 image at 200 samples per pixel with recursion depth up to 100.',
      'Implemented ray–sphere intersection, diffuse scattering and a reusable vec3 / ray / hittable architecture.',
      'Structured as modular headers in an Xcode project.',
    ],
    tech: ['C++', 'Path Tracing', 'Computer Graphics', 'Xcode'],
    github: 'https://github.com/Naveenkharel/MiniRayTracingEngine',
    live: null,
  },
  {
    title: 'Flask & MySQL CI/CD Pipeline',
    role: 'Individual project · App, containers and deployment pipeline',
    description: 'Containerized Flask + MySQL application with an automated, health-gated CI/CD pipeline that publishes to GHCR and deploys to AWS EC2.',
    outcomes: [
      'GitHub Actions brings up Docker Compose, polls /health until the stack is ready, then tears it down.',
      'Publishes versioned images to GHCR and deploys to AWS EC2 from a self-hosted runner.',
      'Added database connection retries and container health checks for reliable deployments.',
    ],
    tech: ['Flask', 'MySQL', 'Docker Compose', 'GitHub Actions', 'GHCR', 'AWS EC2'],
    github: 'https://github.com/Naveenkharel/flask-mysql-cicd-pipeline',
    live: null,
  },
];

const ProjectsOverlay = ({ isOpen, onClose }) => {
  const dialogRef = useOverlayLock(isOpen, onClose);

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
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="projects-title"
            tabIndex={-1}
            className="overlay-box projects-overlay-box"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="overlay-close-button"
              onClick={onClose}
              aria-label="Close Projects dialog"
            >
              ×
            </button>
            <h2 id="projects-title" className="overlay-title">My Projects</h2>

            <div className="projects-scroll-container">
              <div className="projects-grid">
                {projects.map((project) => (
                  <motion.article
                    key={project.title}
                    className="project-card"
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-role">{project.role}</p>
                    <p className="project-description">{project.description}</p>

                    <ul className="project-outcomes">
                      {project.outcomes.map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>

                    <div className="project-tech">
                      {project.tech.map((t) => (
                        <span key={t} className="tech-tag">{t}</span>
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
                  </motion.article>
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
