import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Users,
  FileText,
  CheckSquare,
  IndianRupee,
  Wallet,
  Compass,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  XCircle,
  Award,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import GuardianStatCard from '../../components/guardian/GuardianStatCard';
import CaseStatusBadge from '../../components/guardian/CaseStatusBadge';
import ConfirmationModal from '../../components/guardian/ConfirmationModal';
import EarningsChart from '../../components/guardian/EarningsChart';
import { useGuardian } from '../../context/GuardianContext';
import { useLanguage } from '../../context/LanguageContext';

export default function GuardianDashboard() {
  const { t } = useLanguage();
  const gd = t.panels.guardian.dashboard;
  const {
    profile,
    stats,
    assignments,
    couples,
    activities,
    monthlyEarnings,
    walletSummary,
    acceptAssignment,
    declineAssignment,
  } = useGuardian();
  const navigate = useNavigate();

  const [declineTarget, setDeclineTarget] = useState(null);
  const [dashToast, setDashToast] = useState('');

  const firstName = profile.fullName.split(' ')[0] || 'Rahul';
  const pendingReportsCouples = couples.filter((c) => c.reportStatus === 'Report Pending');
  const urgentAssignments = assignments.filter((a) => a.status === 'New' || a.status === 'Pending');

  const statCards = [
    { label: gd.stats.newAssignments, value: stats.newAssignments, icon: ClipboardList },
    { label: gd.stats.pendingAssignments, value: stats.pendingAssignments, icon: Clock },
    { label: gd.stats.activeCouples, value: stats.activeCouples, icon: Users },
    { label: gd.stats.completedCases, value: stats.completedCases, icon: CheckSquare },
    { label: gd.stats.pendingReports, value: stats.pendingReports, icon: FileText },
    { label: 'Escalated Cases', value: stats.escalationsCount, icon: AlertTriangle },
    {
      label: gd.stats.totalCommission,
      value: `₹${stats.totalCommissionEarned.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      hint: 'Demo Total',
    },
    {
      label: gd.stats.availableBalance,
      value: `₹${stats.availableWalletBalance.toLocaleString('en-IN')}`,
      icon: Wallet,
      hint: `Pending: ₹${walletSummary.pendingCommission.toLocaleString('en-IN')}`,
    },
  ];

  const handleQuickAccept = (item) => {
    acceptAssignment(item.id);
    setDashToast(`Accepted assignment ${item.id} (${item.coupleNames}) — added to Active Couples.`);
    setTimeout(() => setDashToast(''), 4000);
  };

  const handleConfirmDecline = (reason) => {
    if (!declineTarget) return;
    declineAssignment(declineTarget.id, reason);
    setDashToast(
      `Declined assignment ${declineTarget.id} — auto-routed to next eligible Guardian.`
    );
    setDeclineTarget(null);
    setTimeout(() => setDashToast(''), 4000);
  };

  return (
    <div className="gdn-page">
      {/* Welcome Banner */}
      <section className="gdn-welcome">
        <div>
          <p className="gdn-welcome__eyebrow">{gd.eyebrow} • {profile.id}</p>
          <h2>{gd.welcomePrefix} {firstName}!</h2>
          <p>{gd.welcomeSub}</p>
        </div>
        <div className="gdn-welcome__actions">
          <Button to="/guardian/assignments" variant="gold" icon={ClipboardList}>
            {gd.reviewAssignmentsCta}
          </Button>
          <Button to="/guardian/reports" variant="outline-light">
            {gd.submitReportCta}
          </Button>
        </div>
      </section>

      {/* Statistics Cards (8 PDF Operational Metrics) */}
      <section className="gdn-stats-grid" aria-label="Guardian Statistics">
        {statCards.map((s) => (
          <GuardianStatCard
            key={s.label}
            icon={s.icon}
            label={s.label}
            value={s.value}
            hint={s.hint}
          />
        ))}
      </section>

      {dashToast && (
        <div className="gdn-toast" role="status">
          <CheckCircle2 size={17} /> <span>{dashToast}</span>
        </div>
      )}

      {/* Urgent New Engagement Assignments (Priority Action Card per PDF Spec) */}
      {urgentAssignments.length > 0 && (
        <section className="gdn-card" style={{ borderColor: 'var(--color-border-gold)' }}>
          <div className="gdn-card__header">
            <div>
              <h3 className="gdn-card__title">
                <BellRing size={19} style={{ color: 'var(--color-champagne-gold)' }} />{' '}
                {urgentAssignments.length} Urgent Assignment{urgentAssignments.length > 1 ? 's' : ''} Awaiting Response
              </h3>
              <p className="gdn-card__subtitle">
                Engaged couples matched to you by location, religion &amp; availability. Accept to unlock couple details or decline to route to the next Guardian.
              </p>
            </div>
            <Link to="/guardian/assignments" style={{ fontSize: '0.82rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}>
              Open Assignments Queue →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '0.85rem' }}>
            {urgentAssignments.slice(0, 2).map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '0.95rem 1rem',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-gold)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span className="gdn-badge gdn-badge--gold">{item.id}</span>
                  {item.suitabilityScore && (
                    <span className="gdn-badge gdn-badge--success">{item.suitabilityScore}% Suitability</span>
                  )}
                </div>
                <strong style={{ fontSize: '0.98rem', color: 'var(--text-heading)' }}>
                  {item.coupleNames}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {item.location} {item.religion ? `• ${item.religion}` : ''} • Engaged {item.engagementDate}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                  <Button
                    variant="gold"
                    size="sm"
                    icon={CheckCircle2}
                    iconPosition="left"
                    onClick={() => handleQuickAccept(item)}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={XCircle}
                    iconPosition="left"
                    onClick={() => setDeclineTarget(item)}
                  >
                    Decline
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* A. Recent Assignments & F. Quick Actions */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <ClipboardList size={19} /> {gd.recentAssignmentsTitle}
            </h3>
            <Link
              to="/guardian/assignments"
              style={{ fontSize: '0.82rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}
            >
              {t.panels.common.viewAll}
            </Link>
          </div>

          <div className="gdn-table-wrap">
            <table className="gdn-table" style={{ minWidth: 500 }}>
              <thead>
                <tr>
                  <th>Assignment ID</th>
                  <th>Couple Names</th>
                  <th>Assigned</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assignments.slice(0, 4).map((a) => (
                  <tr key={a.id}>
                    <td>
                      <strong>{a.id}</strong>
                    </td>
                    <td>{a.coupleNames}</td>
                    <td>{a.assignedDate}</td>
                    <td>
                      <CaseStatusBadge status={a.status} />
                    </td>
                    <td>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate('/guardian/assignments')}
                      >
                        Review
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <Compass size={19} /> Quick Actions
            </h3>
          </div>
          <div className="gdn-quick-actions">
            <Link to="/guardian/assignments" className="gdn-quick-btn">
              <ClipboardList size={19} />
              <span>View Assignments</span>
            </Link>
            <Link to="/guardian/reports" className="gdn-quick-btn">
              <FileText size={19} />
              <span>Submit Report</span>
            </Link>
            <Link to="/guardian/couples" className="gdn-quick-btn">
              <Users size={19} />
              <span>View Active Couples</span>
            </Link>
            <Link to="/guardian/wallet" className="gdn-quick-btn">
              <Wallet size={19} />
              <span>Check Wallet</span>
            </Link>
          </div>

          {/* C. Pending Reports */}
          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
              <strong style={{ fontSize: '0.92rem', color: 'var(--text-heading)' }}>
                Pending Reports ({pendingReportsCouples.length})
              </strong>
              <Link to="/guardian/reports" style={{ fontSize: '0.78rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}>
                Open Form →
              </Link>
            </div>
            {pendingReportsCouples.length === 0 ? (
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                All active couples have up-to-date progress reports.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {pendingReportsCouples.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.6rem 0.75rem',
                      borderRadius: '10px',
                      backgroundColor: 'var(--bg-page)',
                      border: '1px solid var(--color-border-light)',
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '0.84rem', display: 'block' }}>{c.coupleNames}</strong>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {c.assignmentId} • Next Follow-up: {c.nextFollowUpDate}
                      </span>
                    </div>
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={() => navigate(`/guardian/reports?couple=${c.id}`)}
                    >
                      Submit
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* B. Active Couples */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h3 className="gdn-card__title">
              <Users size={19} /> {gd.activeCouplesTitle} ({couples.length})
            </h3>
            <p className="gdn-card__subtitle">
              Engaged couples currently under your active Guardian guidance.
            </p>
          </div>
          <Button to="/guardian/couples" variant="outline" size="sm" icon={ArrowRight}>
            Manage All Couples
          </Button>
        </div>

        <div className="gdn-cards-grid">
          {couples.slice(0, 3).map((couple) => (
            <article key={couple.id} className="gdn-item-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="gdn-badge gdn-badge--gold">{couple.assignmentId}</span>
                <CaseStatusBadge status={couple.caseStatus} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div className="gdn-couple-avatars">
                  <img src={couple.partnerA.photo} alt={couple.partnerA.name} />
                  <img src={couple.partnerB.photo} alt={couple.partnerB.name} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.08rem' }}>{couple.coupleNames}</h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Engaged {couple.engagementDate} • Assigned {couple.assignedDate}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.4rem' }}>
                <CaseStatusBadge status={couple.reportStatus} />
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(`/guardian/couples/${couple.id}`)}
                >
                  View Details
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* D. Recent Activities & E. Earnings Overview */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">{gd.recentActivitiesTitle}</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {activities.slice(0, 5).map((act) => (
              <div
                key={act.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.75rem 0.9rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                }}
              >
                <div>
                  <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                    {act.title || act.text}
                  </strong>
                  {act.detail && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{act.detail}</span>
                  )}
                </div>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <div>
              <h3 className="gdn-card__title">
                <TrendingUp size={19} /> {gd.earningsOverviewTitle} (Demo)
              </h3>
              <p className="gdn-card__subtitle">
                Available Balance: ₹{walletSummary.availableBalance.toLocaleString('en-IN')}
              </p>
            </div>
            <Button to="/guardian/wallet" variant="outline" size="sm">
              Open Wallet
            </Button>
          </div>
          <EarningsChart data={monthlyEarnings} />
        </div>
      </section>

      {/* Guardian Performance & Reputation Score (PDF Section 34) */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <div>
            <h3 className="gdn-card__title">
              <Award size={19} style={{ color: 'var(--color-champagne-gold)' }} /> Guardian Performance &amp; Reputation Score
            </h3>
            <p className="gdn-card__subtitle">
              Operational quality indicators influencing intelligent Guardian assignment priority.
            </p>
          </div>
          <span className="gdn-badge gdn-badge--gold">
            Reputation Score: {stats.performance?.reputationScore || '4.8 / 5'} • Success Rate: {stats.performance?.successRate || '94%'}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
          {[
            { label: 'Acceptance Rate', val: stats.performance?.acceptanceRate || '94%' },
            { label: 'Completion Rate', val: stats.performance?.completionRate || '92%' },
            { label: 'Avg Response Time', val: stats.performance?.avgResponseTime || '4 mins' },
            { label: 'Report Quality', val: stats.performance?.reportQuality || '4.9 / 5' },
            { label: 'Couple Satisfaction', val: stats.performance?.coupleSatisfaction || '4.8 / 5' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="gdn-stat-card"
              style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}
            >
              <span className="gdn-stat-card__label">{metric.label}</span>
              <strong className="gdn-stat-card__value">{metric.val}</strong>
            </div>
          ))}
        </div>
      </section>

      <ConfirmationModal
        open={Boolean(declineTarget)}
        title={`Decline Assignment ${declineTarget?.id}?`}
        message={`Please provide a brief reason for declining ${declineTarget?.coupleNames}. This assignment will be routed automatically to the next eligible Guardian.`}
        confirmLabel="Confirm Decline & Route Next"
        requireReason
        onConfirm={handleConfirmDecline}
        onCancel={() => setDeclineTarget(null)}
      />
    </div>
  );
}
