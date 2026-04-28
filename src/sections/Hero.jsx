import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToBranches = () => {
    const element = document.getElementById('branches');
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img src="/hero-bg.jpg" alt="" className="hero-bg-img" />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content container">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, x: -200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 2.6, ease: 'easeOut' }}
        >
          WESTMEAD
        </motion.h1>

        <motion.span
          className="hero-accent"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 3.0, ease: 'easeOut' }}
        >
          Supermarket
        </motion.span>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, x: 200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 3.4, ease: 'easeOut' }}
        >
          Your Neighborhood Market
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 3.8, ease: 'easeOut' }}
        >
          <button className="hero-btn hero-btn-primary" onClick={scrollToAbout}>
            Visit Us
          </button>
          <button className="hero-btn hero-btn-outline" onClick={scrollToBranches}>
            Our Branches
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={28} color="#fff" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
