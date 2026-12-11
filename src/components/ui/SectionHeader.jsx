import { motion } from 'framer-motion';
import './SectionHeader.css';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'dark',
}) {
  return (
    <motion.div
      className={`section-header section-header--${align} section-header--${theme}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className={`eyebrow ${align === 'left' ? 'eyebrow-left' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </motion.div>
  );
}
