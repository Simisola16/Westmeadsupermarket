import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Leaf, Home, ShoppingBasket, DollarSign, Truck, ShieldCheck } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: Leaf,
    title: 'Fresh Groceries',
    description: 'Farm-fresh fruits, vegetables, and produce delivered daily to ensure maximum freshness and nutrition for your family.',
  },
  {
    icon: Home,
    title: 'Household Goods',
    description: 'Complete range of cleaning supplies, personal care products, and home essentials from trusted brands.',
  },
  {
    icon: ShoppingBasket,
    title: 'Daily Essentials',
    description: 'Stock up on grains, spices, oils, and all the pantry staples you need for everyday cooking.',
  },
  {
    icon: DollarSign,
    title: 'Great Prices',
    description: 'Competitive pricing and regular promotions to help you save more on every shopping trip.',
  },
  {
    icon: Truck,
    title: 'Two Locations',
    description: 'Conveniently located branches at Westmead Mall and ICT Hub Mokola for easy access across Ibadan.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description: 'Every product on our shelves meets strict quality standards. Shop with confidence and peace of mind.',
  },
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="features section-padding">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">Everything you need for a perfect shopping experience</p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="feature-icon-wrapper">
                <feature.icon size={28} className="feature-icon" />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
