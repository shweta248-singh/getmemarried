import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Sparkles,
  Clock,
  BarChart3,
  HeartHandshake,
  ShieldCheck,
  Wallet,
  ScrollText,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import AdminAnalyticsChart from '../components/AdminAnalyticsChart';
import AdminStatusBadge from '../components/AdminStatusBadge';
import { useAdmin } from '../context/AdminContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function AdminDashboard() {
  const { t } = useLanguage();
  const ad = t.panels.admin.dashboard;
  const {
    adminProfile,
    kpis,
    analytics,
    unifiedWithdrawals,
    auditLogs,
    settings,
  } = useAdmin();

  const primaryKpis = [
    {
      label: ad.primaryKpis.totalUsers,
      value: kpis.totalUsers,
      sub: `${kpis.totalDaters} Daters • ${kpis.totalGuardians} Guardians • ${kpis.verificationOfficers} Verification`,
      icon: Users,
      to: '/admin/users',
    },
    {
      label: ad.primaryKpis.activeUsers,
      value: kpis.activeUsers,
      sub: `${kpis.activeDaters} active Daters across platform`,
      icon: UserCheck,
      to: '/admin/daters',
    },
    {
      label: ad.primaryKpis.engagements,
      value: kpis.totalEngagements,
      sub: `${kpis.totalMatches} mutual matches active`,
      icon: Sparkles,
      to: '/admin/engagements',
    },
    {
      label: ad.primaryKpis.pendingVerification,
      value: kpis.pendingVerification,
      sub: `${kpis.verifiedAccounts} verified accounts • ${kpis.pendingReports} pending Guardian reports`,
      icon: Clock,
      to: '/admin/verification',
    },
  ];

  const secondaryMetrics = [
    { label: ad.secondaryKpis.totalDaters, value: kpis.totalDaters },
    { label: ad.secondaryKpis.activeDaters, value: kpis.activeDaters },
    { label: ad.secondaryKpis.totalGuardians, value: kpis.totalGuardians },
    { label: ad.secondaryKpis.verificationOfficers, value: kpis.verificationOfficers },
    { label: ad.secondaryKpis.totalMatches, value: kpis.totalMatches },
    { label: ad.secondaryKpis.verifiedAccounts, value: kpis.verifiedAccounts },
    { label: ad.secondaryKpis.pendingReports, value: kpis.pendingReports },
    { label: ad.secondaryKpis.openComplaints, value: kpis.openComplaints },
    { label: ad.secondaryKpis.totalRevenue, value: `₹${kpis.totalRevenue.toLocaleString('en-IN')}` },
    { label: ad.secondaryKpis.totalCommission, value: `₹${kpis.totalCommission.toLocaleString('en-IN')}` },
    { label: ad.secondaryKpis.pendingWithdrawals, value: kpis.pendingWithdrawalsCount },
  ];

  return (
    <div className="gdn-page">
      {/* Compact Executive Governance Bar */}
      <section className="adm-topbar-bar">
        <div>
          <span style={{ fontSize: 'var(--text-helper)', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--text-accent-gold)', textTransform: 'uppercase' }}>
            {ad.eyebrow} • {adminProfile.id}
          </span>
          <h2 style={{ fontSize: 'var(--text-dash-page)', fontWeight: 600 }}>{ad.titlePrefix} {adminProfile.fullName}</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {settings.platform.maintenanceMode && (
            <span className="gdn-badge gdn-badge--danger">Maintenance UI Active</span>
          )}
          <Button to="/admin/withdrawals" variant="gold" size="sm">
            {ad.reviewWithdrawalsBtn} ({kpis.pendingWithdrawalsCount})
          </Button>
          <Button to="/admin/reports" variant="outline" size="sm">
            {ad.safetyQueueBtn} ({kpis.openComplaints})
          </Button>
        </div>
      </section>

      {/* 4 Primary KPI Cards */}
      <section className="adm-kpi-primary" aria-label="Primary Platform KPIs">
        {primaryKpis.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.label} to={item.to} className="adm-kpi-card">
              <div className="adm-kpi-card__top">
                <span className="adm-kpi-card__label">{item.label}</span>
                <Icon size={18} style={{ color: 'var(--color-champagne-gold)' }} />
              </div>
              <strong className="adm-kpi-card__val">{item.value}</strong>
              <span className="adm-kpi-card__sub">{item.sub}</span>
            </Link>
          );
        })}
      </section>

      {/* Secondary Metrics Strip */}
      <section className="adm-kpi-secondary" aria-label="Secondary Platform Metrics">
        {secondaryMetrics.map((m) => (
          <div key={m.label} className="adm-mini-metric">
            <span>{m.label}</span>
            <strong>{m.value}</strong>
          </div>
        ))}
      </section>

      {/* Analytics Sections A – D */}
      <section className="adm-analytics-grid">
        {/* A. User Analytics */}
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <Users size={18} /> {ad.analytics.userTitle}
            </h3>
            <span className="gdn-badge gdn-badge--gold">
              {analytics.user.totalRegistrations} Registered
            </span>
          </div>
          <div className="adm-kpi-secondary" style={{ marginBottom: '0.75rem' }}>
            <div className="adm-mini-metric">
              <span>Daily / Recent</span>
              <strong>{analytics.user.dailyRegistrations}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Active</span>
              <strong>{analytics.user.activeUsers}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Pending / Suspended</span>
              <strong>{analytics.user.inactiveOrSuspended}</strong>
            </div>
          </div>
          <AdminAnalyticsChart data={analytics.user.trends} color="var(--color-deep-green)" />
        </div>

        {/* B. Relationship Analytics */}
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <HeartHandshake size={18} /> {ad.analytics.relationshipTitle}
            </h3>
            <span className="gdn-badge gdn-badge--success">
              {analytics.relationship.matchRatePct}% Match Rate
            </span>
          </div>
          <div className="adm-kpi-secondary" style={{ marginBottom: '0.75rem' }}>
            <div className="adm-mini-metric">
              <span>Total Likes Activity</span>
              <strong>{analytics.relationship.totalLikes}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Mutual Matches</span>
              <strong>{analytics.relationship.totalMatches}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Engage Acceptance</span>
              <strong>{analytics.relationship.engagementAcceptancePct}%</strong>
            </div>
          </div>
          <AdminAnalyticsChart
            data={[
              { label: 'Likes', value: analytics.relationship.totalLikes },
              { label: 'Matches', value: analytics.relationship.totalMatches },
              { label: 'Engagements', value: analytics.relationship.totalEngagements },
            ]}
          />
        </div>

        {/* C. Guardian Analytics */}
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <BarChart3 size={18} /> {ad.analytics.guardianTitle}
            </h3>
            <span className="gdn-badge gdn-badge--gold">
              Acceptance: {analytics.guardian.acceptanceRatePct ?? 'N/A'}%
            </span>
          </div>
          <AdminAnalyticsChart
            color="var(--color-deep-green)"
            data={[
              { label: 'Total', value: analytics.guardian.totalAssignments },
              { label: 'Pending', value: analytics.guardian.pendingAssignments },
              { label: 'Accepted', value: analytics.guardian.acceptedAssignments },
              { label: 'Completed', value: analytics.guardian.completedAssignments },
            ]}
          />
        </div>

        {/* D. Verification Analytics */}
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <ShieldCheck size={18} /> {ad.analytics.verificationTitle}
            </h3>
            <span className="gdn-badge gdn-badge--success">
              {analytics.verification.completionRatePct}% Finalized
            </span>
          </div>
          <AdminAnalyticsChart
            data={[
              { label: 'Pending', value: analytics.verification.pendingCases, color: '#b88955' },
              { label: 'Approved', value: analytics.verification.approvedCases, color: '#1f5c47' },
              { label: 'Declined', value: analytics.verification.declinedCases, color: '#a63a3a' },
              { label: 'Flagged', value: analytics.verification.escalatedCases, color: '#b8623d' },
            ]}
          />
        </div>
      </section>

      {/* E. Financial Analytics & Recent Audit / Withdrawals */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <Wallet size={18} /> {ad.analytics.financialTitle}
            </h3>
            <Link to="/admin/finance" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-accent-gold)' }}>
              Open Finance →
            </Link>
          </div>
          <div className="adm-kpi-secondary" style={{ marginBottom: '0.85rem' }}>
            <div className="adm-mini-metric">
              <span>Demo Revenue</span>
              <strong>₹{analytics.financial.totalRevenue.toLocaleString('en-IN')}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Commissions Credited</span>
              <strong>₹{analytics.financial.totalCommission.toLocaleString('en-IN')}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Wallets Available</span>
              <strong>₹{analytics.financial.combinedWalletAvailable.toLocaleString('en-IN')}</strong>
            </div>
            <div className="adm-mini-metric">
              <span>Transactions Logged</span>
              <strong>{analytics.financial.transactionCount}</strong>
            </div>
          </div>

          <div className="gdn-table-wrap">
            <table className="gdn-table">
              <thead>
                <tr>
                  <th>Withdrawal ID</th>
                  <th>Role</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {unifiedWithdrawals.slice(0, 4).map((w) => (
                  <tr key={w.id}>
                    <td><strong>{w.id}</strong></td>
                    <td>{w.requesterRole || 'Guardian'}</td>
                    <td>₹{Number(w.amount).toLocaleString('en-IN')}</td>
                    <td><AdminStatusBadge status={w.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <ScrollText size={18} /> {ad.analytics.auditTitle}
            </h3>
            <Link to="/admin/audit-logs" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-accent-gold)' }}>
              Full Audit Log →
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {auditLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--color-border-light)',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="adm-audit-badge">{log.id}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    {log.date} {log.time}
                  </span>
                </div>
                <strong style={{ display: 'block', marginTop: '0.15rem' }}>
                  {log.action} — {log.target}
                </strong>
                <span style={{ color: 'var(--text-secondary)' }}>{log.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
