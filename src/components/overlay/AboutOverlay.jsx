import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from '../../assets/profile.webp';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './AboutOverlay.css';

const AboutOverlay = ({ isOpen, onClose }) => {
  const dialogRef = useOverlayLock(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay-backdrop about-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
            tabIndex={-1}
            className="about-box"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="about-close-button"
              onClick={onClose}
              aria-label="Close About dialog"
            >
              ×
            </button>

            <div className="about-header">
              <img
                src={profileImg}
                alt="Naveen Sharma Kharel"
                className="about-avatar"
                width="220"
                height="220"
                decoding="async"
              />
              <div>
                <h2 id="about-title">About Me</h2>
                <p className="about-role">Systems · Full-Stack · DevOps</p>
              </div>
            </div>

            <div className="about-body">
              <p>
                I am Naveen Sharma Kharel, a Computer Engineering undergraduate at
                Himalaya College of Engineering (IOE, Tribhuvan University),
                graduating in April 2027. I build and ship systems end to end: React
                frontends, Python, Flask and Node.js backends, and the Linux
                networking and DevOps tooling around them.
              </p>
              <p>
                Recent work includes a demand-based bandwidth allocator that shapes
                traffic with Linux tc, a multi-agent reinforcement learning DDoS
                defence simulated in ns-3, and a grant-funded seed vending platform
                with real-time Firebase sync and eSewa payments. I am most at home on
                problems close to the metal, from packet-level networking to embedded
                firmware, and I care about deployments that are automated and
                reliable.
              </p>
            </div>

            <div className="about-education">
              <h3>Education</h3>
              <ul>
                <li>
                  <strong>B.E. Computer Engineering</strong>
                  <span>Himalaya College of Engineering (IOE, Tribhuvan University)</span>
                </li>
                <li>
                  <strong>Graduating April 2027</strong>
                  <span>Current aggregate: 79%</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AboutOverlay;
