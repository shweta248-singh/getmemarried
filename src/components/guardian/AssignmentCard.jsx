import { motion } from 'framer-motion';
import { MapPin, Calendar, Eye, CheckCircle2, XCircle } from 'lucide-react';
import Button from '../ui/Button';
import CaseStatusBadge from './CaseStatusBadge';

export default function AssignmentCard({
  assignment,
  onView,
  onAccept,
  onDecline,
}) {
  const isActionable = assignment.status === 'New' || assignment.status === 'Pending';

  return (
    <motion.article
      className="gdn-item-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span className="gdn-badge gdn-badge--gold">{assignment.id}</span>
          {assignment.suitabilityScore && (
            <span className="gdn-badge gdn-badge--success">
              {assignment.suitabilityScore}% Suitability
            </span>
          )}
        </div>
        <CaseStatusBadge status={assignment.status} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div className="gdn-couple-avatars">
          <img src={assignment.partnerA.photo} alt={assignment.partnerA.name} />
          <img src={assignment.partnerB.photo} alt={assignment.partnerB.name} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.12rem' }}>{assignment.coupleNames}</h3>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', flexWrap: 'wrap' }}>
            <MapPin size={12} /> {assignment.location}
            {assignment.religion ? ` • ${assignment.religion}` : ''}
            {assignment.languages?.length ? ` • ${assignment.languages.join(', ')}` : ''}
          </span>
        </div>
      </div>

      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, flex: 1 }}>
        {assignment.caseDescription}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
          gap: '0.5rem',
          fontSize: '0.77rem',
          color: 'var(--text-muted)',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--color-border-light)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <Calendar size={12} /> Engaged: {assignment.engagementDate}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          <Calendar size={12} /> Assigned: {assignment.assignedDate}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <Button variant="outline" size="sm" icon={Eye} iconPosition="left" onClick={() => onView(assignment)}>
          View Assignment
        </Button>

        {isActionable && (
          <>
            <Button
              variant="gold"
              size="sm"
              icon={CheckCircle2}
              iconPosition="left"
              onClick={() => onAccept(assignment.id)}
            >
              Accept
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={XCircle}
              iconPosition="left"
              onClick={() => onDecline(assignment)}
            >
              Decline
            </Button>
          </>
        )}
      </div>
    </motion.article>
  );
}
