import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Gallery.css';

const galleryImages = [
  { src: '/gallery1.jpg', alt: 'Fresh fruits and vegetables', category: 'Fresh Produce' },
  { src: '/gallery2.jpg', alt: 'Household essentials', category: 'Household' },
  { src: '/gallery3.jpg', alt: 'Fresh bakery items', category: 'Bakery' },
  { src: '/gallery4.jpg', alt: 'Meat and seafood', category: 'Meat & Fish' },
  { src: '/gallery5.jpg', alt: 'Spices and grains', category: 'Spices' },
  { src: '/gallery6.jpg', alt: 'Frozen foods section', category: 'Frozen' },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="gallery section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle">A glimpse of what awaits you in our stores</p>
        </motion.div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.alt}
              className={`gallery-item gallery-item-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1, ease: 'easeOut' }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={image.src} alt={image.alt} className="gallery-image" />
              <div className="gallery-overlay">
                <span className="gallery-category">{image.category}</span>
                <span className="gallery-alt">{image.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
