import { Check, Clock } from 'lucide-react';
import CaseStatusBadge from './CaseStatusBadge';

export default function RelationshipTimeline({ steps = [] }) {
  return (
    <div className="gdn-timeline">
      {steps.map((item, idx) => {
        const isDone = item.status === 'Completed';
        const isActive = item.status === 'In Progress';
        return (
          <div key={item.step} className="gdn-timeline__step">
            <div className="gdn-timeline__left">
              <span
                className={`gdn-timeline__num ${
                  isDone
                    ? 'gdn-timeline__num--done'
                    : isActive
                      ? 'gdn-timeline__num--active'
                      : 'gdn-timeline__num--pending'
                }`}
              >
                {isDone ? <Check size={13} strokeWidth={2.5} /> : isActive ? <Clock size={12} /> : idx + 1}
              </span>
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                  {item.step}
                </strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
              </div>
            </div>
            <CaseStatusBadge status={item.status} />
          </div>
        );
      })}
    </div>
  );
}
