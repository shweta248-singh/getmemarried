import { motion } from 'framer-motion';

export default function GuardianStatCard({ icon: Icon, label, value, hint }) {
  return (
    <motion.div
      className="gdn-stat-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gdn-stat-card__icon" aria-hidden="true">
        <Icon size={20} />
      </div>
      <div>
        <div className="gdn-stat-card__value">{value}</div>
        <div className="gdn-stat-card__label">{label}</div>
        {hint && <div className="gdn-stat-card__hint">{hint}</div>}
      </div>
    </motion.div>
  );
}
