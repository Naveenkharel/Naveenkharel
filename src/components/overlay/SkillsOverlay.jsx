import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPython, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs,
  FaLinux, FaNetworkWired, FaMicrochip, FaBrain, FaDatabase, FaCode,
  FaAws, FaGitAlt, FaTools
} from 'react-icons/fa';
import {
  SiC, SiCplusplus, SiExpress, SiMongodb, SiTensorflow,
  SiDocker, SiGithubactions, SiMysql, SiFlask, SiFirebase, SiArduino
} from 'react-icons/si';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './SkillsOverlay.css';

const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { icon: <SiC />, label: 'C' },
      { icon: <SiCplusplus />, label: 'C++' },
      { icon: <FaPython />, label: 'Python' },
      { icon: <FaJs />, label: 'JavaScript' },
      { icon: <FaDatabase />, label: 'SQL' },
    ],
  },
  {
    title: 'Web & Backend',
    skills: [
      { icon: <FaReact />, label: 'React' },
      { icon: <FaNodeJs />, label: 'Node.js' },
      { icon: <SiExpress />, label: 'Express' },
      { icon: <SiFlask />, label: 'Flask' },
      { icon: <SiMongodb />, label: 'MongoDB' },
      { icon: <SiMysql />, label: 'MySQL' },
      { icon: <SiFirebase />, label: 'Firebase' },
      { icon: <FaHtml5 />, label: 'HTML' },
      { icon: <FaCss3Alt />, label: 'CSS' },
    ],
  },
  {
    title: 'Systems, Networking & Cloud',
    skills: [
      { icon: <FaLinux />, label: 'Linux / tc' },
      { icon: <FaNetworkWired />, label: 'Scapy / NS-3' },
      { icon: <SiDocker />, label: 'Docker' },
      { icon: <SiGithubactions />, label: 'GitHub Actions' },
      { icon: <FaAws />, label: 'AWS EC2' },
      { icon: <FaGitAlt />, label: 'Git' },
      { icon: <FaBrain />, label: 'PyTorch / ML' },
      { icon: <SiTensorflow />, label: 'TensorFlow' },
      { icon: <FaCode />, label: 'OpenCV' },
    ],
  },
  {
    title: 'Embedded & Hardware',
    skills: [
      { icon: <SiArduino />, label: 'Arduino Mega 2560' },
      { icon: <FaMicrochip />, label: 'ESP8266' },
      { icon: <FaTools />, label: 'Sensors & Actuators' },
    ],
  },
];

const SkillsOverlay = ({ isOpen, onClose }) => {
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
            aria-labelledby="skills-title"
            tabIndex={-1}
            className="overlay-box skills-overlay-box"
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
              aria-label="Close Skills dialog"
            >
              ×
            </button>
            <h2 id="skills-title" className="overlay-title">My Skills</h2>
            <div className="skills-scroll-container">
              <div className="skills-groups">
                {skillGroups.map((group) => (
                  <section key={group.title} className="skill-group" aria-label={group.title}>
                    <h3 className="skill-group-title">{group.title}</h3>
                    <div className="skills-grid">
                      {group.skills.map((skill) => (
                        <motion.div
                          key={skill.label}
                          className="skill-card"
                          whileHover={{ scale: 1.05, y: -4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="skill-icon">{skill.icon}</div>
                          <div className="skill-label">{skill.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SkillsOverlay;
