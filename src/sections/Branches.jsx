import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import './Branches.css';

const branches = [
  {
    name: 'Westmead Mall Branch',
    image: '/branch1.jpg',
    address: 'Wofun Bus Stop, Along Iwo Road, Ibadan, Nigeria',
    phone: '+234 706 375 8983',
    hours: '8:00 AM – 9:00 PM Daily (Friday mornings may vary)',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.9!2d3.9!3d7.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjQnMDAuMCJOIDPCsDU0JzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1',
    rating: '5.0',
  },
  {
    name: 'ICT Hub Branch',
    image: '/branch2.jpg',
    address: 'ICT Hub, Mokola, Ibadan, Nigeria',
    phone: '+234 706 375 8983',
    hours: '8:00 AM – 9:00 PM Daily (Friday mornings may vary)',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.5!2d3.88!3d7.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjInNDguMCJOIDPCsDUyJzQ4LjAiRQ!5e0!3m2!1sen!2sng!4v1',
    rating: '4.6',
  },
];

const Branches = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="branches" className="branches section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="section-title">Our Branches</h2>
          <p className="section-subtitle">Visit us at any of our two convenient locations</p>
        </motion.div>

        <div className="branches-grid">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.name}
              className="branch-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15, ease: 'easeOut' }}
            >
              <div className="branch-image-wrapper">
                <img src={branch.image} alt={branch.name} className="branch-image" />
                <div className="branch-rating">
                  <span className="rating-stars">{'\u2605'.repeat(5)}</span>
                  <span className="rating-value">{branch.rating}</span>
                </div>
              </div>

              <div className="branch-info">
                <h3 className="branch-name">{branch.name}</h3>
                
                <div className="branch-detail">
                  <MapPin size={18} className="branch-icon" />
                  <span>{branch.address}</span>
                </div>
                
                <div className="branch-detail">
                  <Phone size={18} className="branch-icon" />
                  <a href={`tel:${branch.phone.replace(/\s/g, '')}`} className="branch-link">
                    {branch.phone}
                  </a>
                </div>
                
                <div className="branch-detail">
                  <Clock size={18} className="branch-icon" />
                  <span>{branch.hours}</span>
                </div>

                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="branch-directions"
                >
                  <Navigation size={16} />
                  Get Directions
                </a>
              </div>

              <div className="branch-map">
                <iframe
                  src={branch.mapUrl}
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${branch.name}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
