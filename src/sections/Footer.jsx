import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer id="contact" className="footer">
      <div className="footer-top section-padding">
        <div className="container">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="section-title" style={{ color: 'var(--white)' }}>Get In Touch</h2>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>
              We are here to serve you. Reach out anytime!
            </p>
          </motion.div>

          <div className="footer-grid">
            <motion.div
              className="footer-brand"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a href="#home" className="footer-logo">
                <span className="footer-logo-west">WEST</span>
                <span className="footer-logo-mead">MEAD</span>
              </a>
              <p className="footer-description">
                Your trusted neighborhood supermarket in Ibadan. Quality products, 
                competitive prices, and exceptional service since 2018.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-link" aria-label="Facebook">
                  <Globe size={18} />
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <Globe size={18} />
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <Globe size={18} />
                </a>
              </div>
            </motion.div>

            <motion.div
              className="footer-contact"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="footer-heading">Contact Info</h4>
              <div className="footer-detail">
                <Phone size={18} />
                <a href="tel:+2347063758983">+234 706 375 8983</a>
              </div>
              <div className="footer-detail">
                <Mail size={18} />
                <a href="mailto:info@westmeadsupermarket.com">info@westmeadsupermarket.com</a>
              </div>
              <div className="footer-detail">
                <Clock size={18} />
                <span>8:00 AM – 9:00 PM Daily</span>
              </div>
            </motion.div>

            <motion.div
              className="footer-locations"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="footer-heading">Our Locations</h4>
              <div className="footer-location">
                <MapPin size={18} />
                <div>
                  <strong>Westmead Mall</strong>
                  <p>Wofun Bus Stop, Along Iwo Road, Ibadan</p>
                </div>
              </div>
              <div className="footer-location">
                <MapPin size={18} />
                <div>
                  <strong>ICT Hub</strong>
                  <p>Mokola, Ibadan</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="footer-hours"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h4 className="footer-heading">Opening Hours</h4>
              <div className="hours-row">
                <span>Monday – Thursday</span>
                <span>8:00 AM – 9:00 PM</span>
              </div>
              <div className="hours-row">
                <span>Friday</span>
                <span>8:00 AM – 9:00 PM*</span>
              </div>
              <div className="hours-row">
                <span>Saturday – Sunday</span>
                <span>8:00 AM – 9:00 PM</span>
              </div>
              <p className="hours-note">*Friday mornings may vary</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Westmead Supermarket. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
