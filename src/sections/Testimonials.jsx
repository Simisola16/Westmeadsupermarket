import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Adeola Fashola',
    role: 'Regular Customer',
    rating: 5,
    text: 'Westmead Supermarket is my go-to grocery store in Ibadan. The fresh produce is always top quality, and the prices are unbeatable. The staff is incredibly friendly and helpful!',
  },
  {
    name: 'Kunle Adeyemi',
    role: 'Business Owner',
    rating: 5,
    text: 'I have been shopping here for years. They always have everything I need for my household and business. The Iwo Road branch is especially convenient with ample parking.',
  },
  {
    name: 'Ngozi Okonkwo',
    role: 'Food Vendor',
    rating: 5,
    text: 'As someone who buys in bulk for my catering business, I appreciate the competitive prices and consistent quality. The spice section is the best in Ibadan!',
  },
  {
    name: 'Tunde Bakare',
    role: 'Family Man',
    rating: 4,
    text: 'Great selection of household goods and fresh items. The Mokola branch is close to my office so I can quickly pick up essentials after work. Highly recommended.',
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="section-title">What Customers Say</h2>
          <p className="section-subtitle">Real reviews from our valued shoppers</p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <Quote size={32} className="testimonial-quote-icon" />
              
              <div className="testimonial-rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < testimonial.rating ? 'star-filled' : 'star-empty'}
                    fill={i < testimonial.rating ? '#D4AF37' : 'none'}
                  />
                ))}
              </div>

              <p className="testimonial-text">{testimonial.text}</p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="testimonial-info">
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-role">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
