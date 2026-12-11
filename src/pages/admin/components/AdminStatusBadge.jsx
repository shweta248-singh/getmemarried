const STATUS_STYLES = {
  Active: 'success',
  Approved: 'success',
  Verified: 'success',
  Completed: 'success',
  Resolved: 'success',
  Credited: 'success',
  Paid: 'success',
  Accepted: 'success',
  Connected: 'success',
  'Pending Approval': 'gold',
  Invited: 'gold',
  'Pending Review': 'gold',
  'Pending Admin Review': 'gold',
  Pending: 'gold',
  'Under Review': 'gold',
  Processing: 'gold',
  'More Information Required': 'gold',
  'Need More Information': 'gold',
  'Under Investigation': 'gold',
  Activated: 'success',
  Paused: 'muted',
  Normal: 'muted',
  Medium: 'gold',
  Suspended: 'danger',
  Declined: 'danger',
  Rejected: 'danger',
  Flagged: 'danger',
  Escalated: 'danger',
  Open: 'danger',
  High: 'danger',
};

export default function AdminStatusBadge({ status }) {
  const variant = STATUS_STYLES[status] || 'muted';
  return <span className={`gdn-badge gdn-badge--${variant}`}>{status}</span>;
}
