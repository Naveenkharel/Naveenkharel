import React, { useEffect, useRef } from 'react';
import Typewriter from 'typewriter-effect';
import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import homepageImage from '../../assets/image.png';
import aboutAvatar from '../../assets/profile.webp';
import resumePdf from '../../assets/Naveen_Kharel_CV.pdf';
import '../../home.css';
const slideInLeft = {
  hidden: { x: -40, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const bgVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: 'easeOut' } }
};

const Home = () => {
  const canvasRef = useRef(null);

  // Live interactive background canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Preload the About avatar so it is decoded before the overlay opens.
    const avatarPreload = new Image();
    avatarPreload.src = aboutAvatar;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(45, Math.floor((width * height) / 32000));

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.28;
        this.vy = (Math.random() - 0.5) * 0.28;
        this.radius = Math.random() * 1.5 + 0.8;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Gentle mouse interaction
    let mouse = { x: null, y: null, radius: 140 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawFrame = (advance = true) => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint connections
      for (let i = 0; i < particles.length; i++) {
        if (advance) particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Mouse connection
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.16 * (1 - dist / mouse.radius)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }
    };

    // Respect prefers-reduced-motion: paint one static frame, no rAF loop or pointer listeners.
    if (reduceMotion) {
      drawFrame(false);
      const handleReducedResize = () => {
        handleResize();
        drawFrame(false);
      };
      window.addEventListener('resize', handleReducedResize);
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      drawFrame(true);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

 const handleDownloadResume = () => {
  const link = document.createElement('a');
  link.href = resumePdf;
  link.download = 'Naveen_Kharel_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
    <motion.div
      className="hero-section-wrapper"
      variants={bgVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Live Canvas Background */}
      <canvas ref={canvasRef} className="hero-live-canvas" />
      
      {/* Blueprint background grid */}
      <div className="hero-mesh-overlay" />

      <div
        className="hero-section d-flex align-items-center"
        style={{ backgroundImage: `url(${homepageImage})` }}
      >
        <div className="content-wrapper">
          <motion.div
            className="hero-content"
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
          >
            {/* Pulsing Status Badge */}
            <motion.div 
              className="status-badge"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <span className="status-dot"></span>
              <span>Available for Opportunities</span>
            </motion.div>

            <motion.p className="intro-text" variants={slideInLeft} transition={{ delay: 0.2 }}>
              Hello I am,
            </motion.p>

            <motion.h1 className="display-name" variants={slideInLeft} transition={{ delay: 0.35 }}>
              Naveen Sharma Kharel
            </motion.h1>

            <motion.h5 className="typing-text" variants={slideInLeft} transition={{ delay: 0.5 }}>
              I am{' '}
              <span className="typewriter-container">
                <Typewriter
                  options={{
                    strings: ['an Engineer', 'a Tech Enthusiast'],
                    autoStart: true,
                    loop: true,
                    deleteSpeed: 50,
                    delay: 75,
                  }}
                />
              </span>
            </motion.h5>

            {/* Resume Action Only */}
            <motion.div 
              className="cta-container"
              variants={slideInLeft}
              transition={{ delay: 0.65 }}
            >
              <button className="btn-download-resume" onClick={handleDownloadResume}>
                <FiDownload className="btn-icon" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Connections & Location */}
        <motion.div 
          className="hero-footer"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="social-links">
            <a 
              href="https://www.linkedin.com/in/naveen-sharma-kharel-540b17338/" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn"
              className="social-icon-link"
            >
              <FiLinkedin />
            </a>
            <a 
              href="https://github.com/Naveenkharel" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub"
              className="social-icon-link"
            >
              <FiGithub />
            </a>
            <a 
              href="mailto:naveensharmakharel@gmail.com" 
              aria-label="Email"
              className="social-icon-link"
            >
              <FiMail />
            </a>
          </div>
          <div className="divider-dot" />
          <div className="location-tag">
            <FiMapPin className="loc-icon" />
            <span>Based in Nepal</span>
          </div>
        </motion.div>

        {/* Subtle Breathing Scroll Indicator */}
        <motion.div 
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="mouse-wheel"></div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;