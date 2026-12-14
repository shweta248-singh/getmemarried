import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, FileText, Phone, Eye, History } from 'lucide-react';
import Button from '../ui/Button';
import CaseStatusBadge from './CaseStatusBadge';

export default function CoupleCard({ couple, onContactInfo }) {
  const navigate = useNavigate();

  return (
    <motion.article
      className="gdn-item-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span className="gdn-badge gdn-badge--gold">
          {couple.assignmentId} • {couple.caseId}
        </span>
        <CaseStatusBadge status={couple.caseStatus} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div className="gdn-couple-avatars">
          <img src={couple.partnerA.photo} alt={couple.partnerA.name} />
          <img src={couple.partnerB.photo} alt={couple.partnerB.name} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.14rem' }}>{couple.coupleNames}</h3>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{couple.location}</span>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 120px), 1fr))',
          gap: '0.45rem 0.75rem',
          fontSize: '0.78rem',
          color: 'var(--text-secondary)',
          padding: '0.7rem',
          borderRadius: '10px',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--color-border-light)',
        }}
      >
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Engagement</span>
          <strong>{couple.engagementDate}</strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Assigned</span>
          <strong>{couple.assignedDate}</strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Last Contact</span>
          <strong>{couple.lastContactDate}</strong>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Next Follow-up</span>
          <strong>{couple.nextFollowUpDate}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Report Status:</span>
        <CaseStatusBadge status={couple.reportStatus} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', paddingTop: '0.45rem', borderTop: '1px solid var(--color-border-light)' }}>
        <Button
          variant="primary"
          size="sm"
          icon={Eye}
          iconPosition="left"
          onClick={() => navigate(`/guardian/couples/${couple.id}`)}
        >
          View Couple
        </Button>
        <Button
          variant="outline"
          size="sm"
          icon={Phone}
          iconPosition="left"
          onClick={() => onContactInfo(couple)}
        >
          Contact Info
        </Button>
        <Button
          variant="gold"
          size="sm"
          icon={FileText}
          iconPosition="left"
          onClick={() => navigate(`/guardian/reports?couple=${couple.id}`)}
        >
          Submit Report
        </Button>
        <Button
          variant="ghost"
          size="sm"
          icon={History}
          iconPosition="left"
          onClick={() => navigate(`/guardian/couples/${couple.id}#reports-history`)}
        >
          History
        </Button>
      </div>
    </motion.article>
  );
}
