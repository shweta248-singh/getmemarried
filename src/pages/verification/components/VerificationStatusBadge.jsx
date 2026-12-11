const BADGE_VARIANTS = {
  'Pending Review': 'gold',
  'More Information Required': 'gold',
  'Under Investigation': 'gold',
  'Pending Admin Review': 'gold',
  Medium: 'gold',
  Normal: 'muted',
  Approved: 'success',
  Verified: 'success',
  Credited: 'success',
  Resolved: 'success',
  Paid: 'success',
  Reviewed: 'success',
  Continue: 'success',
  Declined: 'danger',
  Flagged: 'danger',
  Escalated: 'danger',
  Open: 'danger',
  High: 'danger',
  Rejected: 'danger',
};

export default function VerificationStatusBadge({ status }) {
  const variant = BADGE_VARIANTS[status] || 'muted';
  return <span className={`gdn-badge gdn-badge--${variant}`}>{status}</span>;
}
