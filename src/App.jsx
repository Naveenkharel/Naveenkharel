import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import ContactOverlay from './components/overlay/ContactOverlay';
import AboutOverlay from './components/overlay/AboutOverlay';
import SkillsOverlay from './components/overlay/SkillsOverlay';
import ProjectsOverlay from './components/overlay/ProjectsOverlay';
import './App.css';

function App() {
  // One state controls which overlay is open (null = none).
  // Only one overlay can ever be open at a time.
  const [activeOverlay, setActiveOverlay] = React.useState(null);

  const close = () => setActiveOverlay(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container">
        <div className="navbar-glass-container">
          <Navbar
            onContactClick={() => setActiveOverlay('contact')}
            onSkillsClick={() => setActiveOverlay('skills')}
            onAboutClick={() => setActiveOverlay('about')}
            onProjectsClick={() => setActiveOverlay('projects')}
          />
        </div>

        <AppRoutes />

        <ContactOverlay  isOpen={activeOverlay === 'contact'}  onClose={close} />
        <AboutOverlay    isOpen={activeOverlay === 'about'}    onClose={close} />
        <SkillsOverlay   isOpen={activeOverlay === 'skills'}   onClose={close} />
        <ProjectsOverlay isOpen={activeOverlay === 'projects'} onClose={close} />
      </div>
    </MotionConfig>
  );
}

export default App;