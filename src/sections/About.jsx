import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Award, Users, Clock } from 'lucide-react';
import './About.css';

const stats = [
  { icon: Star, value: '5.0', label: 'Google Rating', sub: 'Westmead Mall Branch' },
  { icon: Star, value: '4.6', label: 'Google Rating', sub: 'ICT Hub Branch' },
  { icon: Users, value: '2', label: 'Convenient Locations', sub: 'Across Ibadan' },
  { icon: Clock, value: '13', label: 'Hours Daily', sub: '8AM – 9PM' },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="section-title">About Us</h2>
          <p className="section-subtitle">Your trusted neighborhood grocery partner</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <h3 className="about-heading">
              Freshness You Can Trust, <span className="gold-accent">Prices You Will Love</span>
            </h3>
            <p className="about-paragraph">
              Westmead Supermarket has been serving the Ibadan community with pride, 
              offering a wide selection of fresh groceries, household essentials, and 
              quality products at competitive prices. Our commitment to excellence has 
              earned us top ratings from our loyal customers.
            </p>
            <p className="about-paragraph">
              From farm-fresh produce to everyday household necessities, we stock 
              everything your family needs under one roof. Our friendly staff and clean, 
              organized stores make shopping a pleasant experience every time.
            </p>
            <div className="about-awards">
              <div className="award-item">
                <Award size={20} className="award-icon" />
                <span>Top Rated Supermarket in Ibadan</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <img src="/branch2.jpg" alt="Westmead Supermarket interior" className="about-image" />
            <div className="about-image-badge">
              <span className="badge-years">Since</span>
              <span className="badge-number">2018</span>
            </div>
          </motion.div>
        </div>

        <div className="about-stats">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
            >
              <stat.icon size={28} className="stat-icon" />
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-sub">{stat.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
