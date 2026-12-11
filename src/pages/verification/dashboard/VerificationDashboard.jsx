import { Link } from 'react-router-dom';
import {
  Clock,
  ShieldCheck,
  XCircle,
  FileText,
  FolderKanban,
  CheckCircle2,
  IndianRupee,
  Wallet,
  Inbox,
  TrendingUp,
  Activity,
} from 'lucide-react';
import Button from '../../../components/ui/Button';
import GuardianStatCard from '../../../components/guardian/GuardianStatCard';
import VerificationStatusBadge from '../components/VerificationStatusBadge';
import { useVerification } from '../context/VerificationContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function VerificationDashboard() {
  const { t } = useLanguage();
  const vd = t.panels.verification.dashboard;
  const {
    officerProfile,
    stats,
    cases,
    recentActivities,
    walletSummary,
  } = useVerification();

  const firstName = officerProfile.fullName.split(' ')[0] || 'Priya';

  const statCards = [
    { label: vd.stats.pendingVerification, value: stats.pendingVerification, icon: Clock },
    {
      label: vd.stats.verifiedAccounts,
      value: stats.verifiedAccounts,
      icon: ShieldCheck,
      hint: `${stats.approvedCases} verified couples`,
    },
    { label: vd.stats.declinedVerification, value: stats.declinedVerification, icon: XCircle },
    { label: vd.stats.guardianReports, value: stats.guardianReportsCount, icon: FileText },
    { label: vd.stats.activeCases, value: stats.activeCases, icon: FolderKanban },
    { label: vd.stats.completedVerification, value: stats.completedVerification, icon: CheckCircle2 },
    {
      label: vd.stats.commissionEarned,
      value: `₹${stats.commissionEarned.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      hint: `₹${walletSummary.perCaseRate.toLocaleString('en-IN')}/case (Demo)`,
    },
    {
      label: vd.stats.walletBalance,
      value: `₹${stats.walletBalance.toLocaleString('en-IN')}`,
      icon: Wallet,
      hint: `Pending est: ₹${walletSummary.pendingEarnings.toLocaleString('en-IN')}`,
    },
  ];

  const totalSafe = Math.max(1, stats.totalCases);
  const overviewBars = [
    {
      label: 'Total Cases',
      count: stats.totalCases,
      color: 'var(--color-deep-green)',
      pct: 100,
    },
    {
      label: 'Pending Cases',
      count: stats.pendingVerification,
      color: 'var(--color-champagne-gold)',
      pct: Math.round((stats.pendingVerification / totalSafe) * 100),
    },
    {
      label: 'Approved Cases',
      count: stats.approvedCases,
      color: 'var(--color-success)',
      pct: Math.round((stats.approvedCases / totalSafe) * 100),
    },
    {
      label: 'Declined Cases',
      count: stats.declinedVerification,
      color: 'var(--color-error)',
      pct: Math.round((stats.declinedVerification / totalSafe) * 100),
    },
    {
      label: 'Flagged Cases',
      count: stats.flaggedCases,
      color: '#b8623d',
      pct: Math.round((stats.flaggedCases / totalSafe) * 100),
    },
  ];

  const recentCases = [...cases]
    .sort((a, b) => String(b.submittedDate).localeCompare(String(a.submittedDate)))
    .slice(0, 5);

  const recentReports = recentCases.filter((c) => Boolean(c.guardianReport));

  return (
    <div className="gdn-page">
      {/* Welcome Banner */}
      <section className="gdn-welcome">
        <div>
          <p className="gdn-welcome__eyebrow">
            {vd.eyebrow} • {officerProfile.id}
          </p>
          <h2>{vd.welcomePrefix} {firstName}!</h2>
          <p>{vd.welcomeSub}</p>
        </div>
        <div className="gdn-welcome__actions">
          <Button to="/verification/requests" variant="gold" icon={Inbox}>
            {vd.incomingCta} ({stats.pendingVerification})
          </Button>
          <Button to="/verification/cases" variant="outline-light">
            {vd.allCasesCta}
          </Button>
        </div>
      </section>

      {/* 8 Summary Cards */}
      <section className="gdn-stats-grid" aria-label="Verification Dashboard Statistics">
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

      {/* Overview Breakdown & Recent Guardian Reports */}
      <section className="gdn-split-grid">
        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <TrendingUp size={19} /> {vd.overviewTitle}
            </h3>
            <span className="gdn-badge gdn-badge--gold">{stats.totalCases} Total Cases</span>
          </div>

          <div className="vrf-overview-bars">
            {overviewBars.map((bar) => (
              <div key={bar.label}>
                <div className="vrf-bar-row__head">
                  <span>{bar.label}</span>
                  <strong>
                    {bar.count} ({bar.pct}%)
                  </strong>
                </div>
                <div className="vrf-bar-track">
                  <div
                    className="vrf-bar-fill"
                    style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gdn-card">
          <div className="gdn-card__header">
            <h3 className="gdn-card__title">
              <FileText size={19} /> {vd.recentReportsTitle}
            </h3>
            <Link
              to="/verification/reports"
              style={{ fontSize: '0.82rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}
            >
              {t.panels.common.viewAll}
            </Link>
          </div>

          {recentReports.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              No Guardian reports have been received yet.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {recentReports.map((item) => (
                <div
                  key={item.reportId}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    padding: '0.7rem 0.85rem',
                    borderRadius: '10px',
                    backgroundColor: 'var(--bg-page)',
                    border: '1px solid var(--color-border-light)',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <strong style={{ fontSize: '0.88rem' }}>{item.reportId}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        • {item.coupleNames}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Guardian: {item.guardian?.name} • Submitted {item.submittedDate} •{' '}
                      Recommendation: <strong>{item.guardianReport?.recommendation}</strong>
                    </p>
                  </div>
                  <Link
                    to={`/verification/cases/${item.id}`}
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--text-accent-gold)',
                      textDecoration: 'underline',
                    }}
                  >
                    Inspect Case
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Verification Cases Table */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <FolderKanban size={19} /> {vd.recentCasesTitle}
          </h3>
          <Link
            to="/verification/cases"
            style={{ fontSize: '0.82rem', color: 'var(--text-accent-gold)', fontWeight: 600 }}
          >
            Open Cases Directory →
          </Link>
        </div>

        <div className="gdn-table-wrap">
          <table className="gdn-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Couple Name</th>
                <th>Guardian</th>
                <th>Submitted Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentCases.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.id}</strong>
                  </td>
                  <td>{c.coupleNames}</td>
                  <td>{c.guardian?.name}</td>
                  <td>{c.submittedDate}</td>
                  <td>
                    <VerificationStatusBadge status={c.status} />
                  </td>
                  <td>
                    <Button to={`/verification/cases/${c.id}`} variant="outline" size="sm">
                      View Case
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Verification Activity */}
      <section className="gdn-card">
        <div className="gdn-card__header">
          <h3 className="gdn-card__title">
            <Activity size={19} /> {vd.activityTitle}
          </h3>
        </div>
        <div className="gdn-timeline">
          {recentActivities.slice(0, 6).map((act) => (
            <div key={act.id} className="gdn-timeline__item">
              <span className="gdn-timeline__dot gdn-timeline__dot--done" />
              <div className="gdn-timeline__body">
                <h4>
                  {act.title}{' '}
                  <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    ({act.caseId})
                  </span>
                </h4>
                <p>
                  {act.detail} • {act.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
