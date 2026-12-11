import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  INITIAL_ESCALATIONS,
  INITIAL_GUARDIAN_ACTIVITIES,
  INITIAL_GUARDIAN_ASSIGNMENTS,
  INITIAL_GUARDIAN_COUPLES,
  INITIAL_GUARDIAN_NOTIFICATIONS,
  INITIAL_GUARDIAN_PROFILE,
  INITIAL_GUARDIAN_REPORTS,
  INITIAL_GUARDIAN_SETTINGS,
  INITIAL_MONTHLY_EARNINGS,
  INITIAL_COMPLETED_CASES,
  INITIAL_WALLET_TRANSACTIONS,
  INITIAL_WITHDRAWALS,
} from '../data/guardianMockData';
import {
  SHARED_WORKFLOW_EVENT,
  loadSharedWorkflowState,
  markCommissionCreditsSynced,
  markGuardianNotificationsSynced,
  publishGuardianEscalationToSharedQueue,
  publishGuardianReportToSharedQueue,
  publishWithdrawalToAdminQueue,
  syncGuardianAssignmentStatus,
} from '../services/sharedDemoWorkflow';
import { useAuth } from './AuthContext';

const GuardianContext = createContext(null);
export const GUARDIAN_STORAGE_KEY = 'gmm_guardian_demo_v1';

function buildInitialGuardianState() {
  return {
    profile: INITIAL_GUARDIAN_PROFILE,
    assignments: INITIAL_GUARDIAN_ASSIGNMENTS,
    couples: INITIAL_GUARDIAN_COUPLES,
    reports: INITIAL_GUARDIAN_REPORTS,
    escalations: INITIAL_ESCALATIONS,
    completedCases: INITIAL_COMPLETED_CASES,
    monthlyEarnings: INITIAL_MONTHLY_EARNINGS,
    transactions: INITIAL_WALLET_TRANSACTIONS,
    withdrawals: INITIAL_WITHDRAWALS,
    notifications: INITIAL_GUARDIAN_NOTIFICATIONS,
    activities: INITIAL_GUARDIAN_ACTIVITIES,
    settings: INITIAL_GUARDIAN_SETTINGS,
  };
}

function normalizeNote(note) {
  const dateVal = note?.createdAt || note?.date || new Date().toISOString().slice(0, 10);
  return {
    ...note,
    createdAt: dateVal,
    date: dateVal,
  };
}

function normalizeCouple(c) {
  const parts = String(c?.coupleNames || 'Partner A & Partner B').split('&');
  const today = new Date().toISOString().slice(0, 10);
  return {
    ...c,
    caseId: c?.caseId || 'CASE-301',
    assignmentId: c?.assignmentId || 'ASN-9000',
    location: c?.location || 'India',
    religion: c?.religion || 'Hindu',
    languages: Array.isArray(c?.languages) && c.languages.length ? c.languages : ['English', 'Hindi'],
    suitabilityScore: c?.suitabilityScore ?? 92,
    matchDate: c?.matchDate || c?.engagementDate || today,
    engagementDate: c?.engagementDate || today,
    assignedDate: c?.assignedDate || today,
    lastContactDate: c?.lastContactDate || today,
    nextFollowUpDate: c?.nextFollowUpDate || today,
    followUpStatus: c?.followUpStatus || 'Scheduled',
    reportStatus: c?.reportStatus || 'Report Pending',
    assignmentStatus: c?.assignmentStatus || 'Accepted',
    caseStatus: c?.caseStatus || 'Counselling In Progress',
    partnerA: {
      name: parts[0]?.trim() || 'Partner A',
      age: 28,
      occupation: 'Verified Member',
      city: 'India',
      email: 'partnerA@demo.getmemarried.example',
      phone: '+91 98200 10101 (Demo)',
      photo: '/assets/images/profiles/aarav.jpg',
      ...(c?.partnerA || {}),
    },
    partnerB: {
      name: parts[1]?.trim() || 'Partner B',
      age: 26,
      occupation: 'Verified Member',
      city: 'India',
      email: 'partnerB@demo.getmemarried.example',
      phone: '+91 98200 20202 (Demo)',
      photo: '/assets/images/profiles/meera.jpg',
      ...(c?.partnerB || {}),
    },
    timeline: Array.isArray(c?.timeline) ? c.timeline : [],
    notes: Array.isArray(c?.notes) ? c.notes.map(normalizeNote) : [],
  };
}

function normalizeCompletedCase(cc) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    ...cc,
    id: cc?.id || `CMP-${Date.now()}`,
    caseId: cc?.caseId || cc?.assignmentId || 'CASE-DONE',
    assignmentId: cc?.assignmentId || 'ASN-DEMO',
    coupleNames: cc?.coupleNames || 'Assigned Couple',
    partnerAPhoto: cc?.partnerAPhoto || '/assets/images/story-couple-1.jpg',
    partnerBPhoto: cc?.partnerBPhoto || '/assets/images/story-couple-2.jpg',
    location: cc?.location || 'India',
    assignmentDate: cc?.assignmentDate || cc?.assignedDate || today,
    completionDate: cc?.completionDate || cc?.completedDate || today,
    finalReportId: cc?.finalReportId || cc?.reportId || 'RPT-VERIFIED',
    finalReportStatus: cc?.finalReportStatus || cc?.finalStatus || cc?.outcome || 'Approved • Verified',
    commissionAmount: Number(cc?.commissionAmount ?? 12000),
    commissionStatus: cc?.commissionStatus || 'Paid to Wallet',
    summary:
      cc?.summary ||
      cc?.reportSummary ||
      'Completed alignment counselling, progress reporting, and verification closure.',
  };
}

function normalizeTransaction(txn) {
  const normalizedType = txn?.type === 'Commission' ? 'Credit' : txn?.type || 'Credit';
  return {
    ...txn,
    assignmentId: txn?.assignmentId || txn?.caseId || '—',
    type: normalizedType,
    amount: Math.abs(Number(txn?.amount || 0)),
    status: txn?.status || 'Completed',
  };
}

function normalizeGuardianState(raw) {
  const base = buildInitialGuardianState();
  const merged = { ...base, ...(raw || {}) };
  return {
    ...merged,
    profile: {
      ...base.profile,
      ...(merged.profile || {}),
      languages: Array.isArray(merged.profile?.languages)
        ? merged.profile.languages
        : base.profile.languages,
      expertise: Array.isArray(merged.profile?.expertise)
        ? merged.profile.expertise
        : base.profile.expertise,
    },
    assignments: Array.isArray(merged.assignments) ? merged.assignments : base.assignments,
    couples: Array.isArray(merged.couples) ? merged.couples.map(normalizeCouple) : base.couples,
    reports: Array.isArray(merged.reports)
      ? merged.reports.map((r) => ({ ...r, assignmentId: r.assignmentId || 'ASN-DEMO' }))
      : base.reports,
    escalations: Array.isArray(merged.escalations)
      ? merged.escalations.map((e) => ({
          ...e,
          verificationStatus: e.verificationStatus || 'Verification Team Notified (Demo)',
        }))
      : base.escalations,
    completedCases: Array.isArray(merged.completedCases)
      ? merged.completedCases.map(normalizeCompletedCase)
      : base.completedCases,
    transactions: Array.isArray(merged.transactions)
      ? merged.transactions.map(normalizeTransaction)
      : base.transactions,
    withdrawals: Array.isArray(merged.withdrawals) ? merged.withdrawals : base.withdrawals,
    notifications: Array.isArray(merged.notifications) ? merged.notifications : base.notifications,
    activities: Array.isArray(merged.activities) ? merged.activities : base.activities,
    monthlyEarnings: Array.isArray(merged.monthlyEarnings)
      ? merged.monthlyEarnings
      : base.monthlyEarnings,
    settings: {
      notifications: { ...base.settings.notifications, ...(merged.settings?.notifications || {}) },
      privacy: { ...base.settings.privacy, ...(merged.settings?.privacy || {}) },
      availability: { ...base.settings.availability, ...(merged.settings?.availability || {}) },
    },
  };
}

function loadGuardianDemoState() {
  try {
    const raw = window.localStorage.getItem(GUARDIAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.profile) {
        return normalizeGuardianState(parsed);
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return buildInitialGuardianState();
}

export function GuardianProvider({ children }) {
  const { updateSessionUser } = useAuth();
  const [state, setState] = useState(loadGuardianDemoState);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(GUARDIAN_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  // Sync cross-panel updates from sharedDemoWorkflow (Dater GetMe Engage, Verification approvals, Admin payout decisions)
  const syncFromShared = useCallback(() => {
    const shared = loadSharedWorkflowState();
    const myGuardianId = state.profile?.id || 'GRD-2048';

    setState((prev) => {
      let changed = false;
      let nextAssignments = [...prev.assignments];
      let nextCouples = [...prev.couples];
      let nextTransactions = [...prev.transactions];
      let nextWithdrawals = [...prev.withdrawals];
      let nextNotifications = [...prev.notifications];
      let nextCompleted = [...prev.completedCases];

      // 1. Add newly engaged couples sent by Dater Panel
      const newEngagements = (shared.engagements || []).filter(
        (eng) =>
          eng.engagementStatus === 'Guardian Assigned' &&
          !nextAssignments.some((a) => a.id === eng.assignmentId || a.coupleId === eng.coupleId)
      );
      if (newEngagements.length > 0) {
        changed = true;
        newEngagements.forEach((eng) => {
          nextAssignments.unshift({
            id: eng.assignmentId,
            coupleId: eng.coupleId,
            caseId: eng.caseId || `CASE-${Math.floor(310 + Math.random() * 680)}`,
            coupleNames: eng.coupleNames,
            partnerA: {
              name: eng.coupleNames.split('&')[0]?.trim() || 'Partner A',
              age: 28,
              city: eng.city || 'Mumbai',
              occupation: 'Verified Member',
              photo: '/assets/images/profiles/aarav.jpg',
            },
            partnerB: {
              name: eng.coupleNames.split('&')[1]?.trim() || 'Partner B',
              age: 27,
              city: eng.partnerCity || 'Bengaluru',
              occupation: 'Verified Member',
              photo: '/assets/images/profiles/meera.jpg',
            },
            location: eng.location || 'Mumbai & Bengaluru, India',
            religion: eng.religion || 'Hindu',
            languages: eng.languages || ['English', 'Hindi'],
            suitabilityScore: 94,
            matchDate: eng.matchDate || eng.engagementDate,
            engagementDate: eng.engagementDate,
            assignedDate: eng.assignedDate,
            status: 'New',
            caseDescription:
              'Newly engaged couple via GetMe Engage awaiting Guardian review and acceptance.',
          });
          if (
            !nextNotifications.some(
              (n) => n.relatedId === eng.assignmentId || n.title.includes(eng.assignmentId)
            )
          ) {
            nextNotifications.unshift({
              id: `NOTIF-${Date.now()}-${eng.assignmentId}`,
              category: 'New Assignment',
              title: `New Engagement Assignment (${eng.assignmentId})`,
              message: `${eng.coupleNames} accepted GetMe Engage. Review and Accept or Decline.`,
              time: 'Just now',
              read: false,
              link: '/guardian/assignments',
              relatedId: eng.assignmentId,
            });
          }
        });
      }

      // 2. Consume Guardian commission credits generated by Verification Team Approval
      const unsyncedCredits = (shared.walletCommissionCredits || []).filter(
        (c) =>
          !c.syncedToGuardianWallet &&
          (c.guardianId === myGuardianId || !c.guardianId) &&
          !nextTransactions.some((t) => t.id === c.id)
      );
      if (unsyncedCredits.length > 0) {
        changed = true;
        unsyncedCredits.forEach((c) => {
          const matchedCouple = nextCouples.find(
            (cpl) => cpl.id === c.coupleId || cpl.coupleNames === c.coupleNames
          );
          const creditAmount = Number(c.amount || 12000);
          nextTransactions.unshift({
            id: c.id,
            assignmentId: c.assignmentId || matchedCouple?.assignmentId || c.vrfCaseId || '—',
            date: c.date,
            type: 'Credit',
            coupleNames: c.coupleNames,
            caseId: c.vrfCaseId || c.assignmentId,
            description: `Verification Approved Commission (${c.vrfCaseId || c.reportId})`,
            amount: creditAmount,
            status: 'Completed',
          });
          nextCouples = nextCouples.map((cpl) =>
            cpl.id === c.coupleId || cpl.coupleNames === c.coupleNames
              ? {
                  ...cpl,
                  assignmentStatus: 'Completed',
                  caseStatus: 'Completed',
                  reportStatus: 'Approved • Verified',
                  verificationStatus: 'Verified',
                  commissionEarned: (cpl.commissionEarned || 0) + creditAmount,
                  timeline: (cpl.timeline || []).map((step) =>
                    step.step === 'Verification Review'
                      ? { ...step, status: 'Completed', date: c.date }
                      : step
                  ),
                }
              : cpl
          );
          nextAssignments = nextAssignments.map((a) =>
            a.id === c.assignmentId || a.coupleId === c.coupleId
              ? { ...a, status: 'Completed' }
              : a
          );
          if (
            !nextCompleted.some(
              (cc) => cc.coupleNames === c.coupleNames || cc.assignmentId === c.assignmentId
            )
          ) {
            nextCompleted.unshift(
              normalizeCompletedCase({
                id: `CMP-${Date.now()}-${c.coupleId || 'NEW'}`,
                caseId: matchedCouple?.caseId || c.vrfCaseId || 'CASE-VERIFIED',
                assignmentId: c.assignmentId || matchedCouple?.assignmentId || 'ASN-DEMO',
                coupleNames: c.coupleNames,
                partnerAPhoto: matchedCouple?.partnerA?.photo,
                partnerBPhoto: matchedCouple?.partnerB?.photo,
                location: matchedCouple?.location,
                assignmentDate: matchedCouple?.assignedDate || c.date,
                completionDate: c.date,
                finalReportId: c.reportId || 'RPT-VERIFIED',
                finalReportStatus: 'Approved • Verified',
                commissionAmount: creditAmount,
                commissionStatus: 'Paid to Wallet',
                summary:
                  'Verified cleanly via Guardian progress report & Verification Team approval.',
              })
            );
          }
        });
        markCommissionCreditsSynced(unsyncedCredits.map((c) => c.id));
      }

      // 3. Consume Guardian notifications emitted by Verification Team / Dater
      const unsyncedNotifs = (shared.guardianNotifications || []).filter(
        (n) => !n.syncedToGuardianNotifications && !nextNotifications.some((en) => en.id === n.id)
      );
      if (unsyncedNotifs.length > 0) {
        changed = true;
        nextNotifications = [
          ...unsyncedNotifs.map((n) => ({
            id: n.id,
            category: n.category || 'System Alerts',
            title: n.title,
            message: n.message,
            time: n.time || 'Just now',
            read: false,
            link: n.link || '/guardian/notifications',
          })),
          ...nextNotifications,
        ];
        markGuardianNotificationsSynced(unsyncedNotifs.map((n) => n.id));
      }

      // 4. Sync Withdrawal status updates approved/paid/rejected by Super Admin
      const sharedWdrs = shared.adminWithdrawalsQueue || [];
      nextWithdrawals = nextWithdrawals.map((w) => {
        const match = sharedWdrs.find((sw) => sw.id === w.id);
        if (match && match.status !== w.status) {
          changed = true;
          nextTransactions = nextTransactions.map((t) =>
            t.caseId === w.id || t.assignmentId === w.id
              ? { ...t, status: match.status }
              : t
          );
          return { ...w, status: match.status, adminNotes: match.adminNotes || w.adminNotes };
        }
        return w;
      });

      // 5. Sync Verification Team decisions on Guardian reports (More Info Required / Declined / Flagged / Approved)
      let nextReports = [...prev.reports];
      (shared.verificationQueue || []).forEach((vq) => {
        if (!vq.verificationDecision || vq.verificationDecision === 'Pending Review') return;
        const targetRpt = nextReports.find((r) => r.id === vq.reportId);
        if (targetRpt && targetRpt.status !== vq.verificationDecision) {
          changed = true;
          nextReports = nextReports.map((r) =>
            r.id === vq.reportId ? { ...r, status: vq.verificationDecision } : r
          );
        }
        nextCouples = nextCouples.map((c) => {
          if (c.id !== vq.coupleId && c.assignmentId !== vq.assignmentId) return c;
          const desiredReportStatus = vq.verificationDecision;
          const desiredCaseStatus =
            vq.verificationDecision === 'Approved'
              ? 'Completed'
              : vq.verificationDecision === 'More Information Required'
                ? 'Report Pending'
                : vq.verificationDecision === 'Flagged' || vq.verificationDecision === 'Escalated'
                  ? 'Flagged for Verification Review'
                  : vq.verificationDecision === 'Declined'
                    ? 'Verification Declined'
                    : c.caseStatus;
          if (c.reportStatus === desiredReportStatus && c.caseStatus === desiredCaseStatus) {
            return c;
          }
          changed = true;
          return {
            ...c,
            reportStatus: desiredReportStatus,
            caseStatus: desiredCaseStatus,
          };
        });
      });

      if (!changed) return prev;
      return {
        ...prev,
        assignments: nextAssignments,
        couples: nextCouples,
        reports: nextReports,
        transactions: nextTransactions,
        withdrawals: nextWithdrawals,
        notifications: nextNotifications,
        completedCases: nextCompleted,
      };
    });
  }, [state.profile?.id]);

  useEffect(() => {
    syncFromShared();
    const handler = () => syncFromShared();
    window.addEventListener(SHARED_WORKFLOW_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SHARED_WORKFLOW_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, [syncFromShared]);

  const walletSummary = useMemo(() => {
    const isCredit = (t) => t.type === 'Credit' || t.type === 'Commission';
    const completedTxns = state.transactions.filter(
      (t) => isCredit(t) && t.status === 'Completed'
    );
    const pendingTxns = state.transactions.filter(
      (t) => isCredit(t) && t.status === 'Pending'
    );
    const totalWithdrawals = state.withdrawals
      .filter((w) => w.status === 'Paid')
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);
    const pendingWithdrawals = state.withdrawals
      .filter((w) =>
        ['Pending', 'Pending Approval', 'Pending Admin Review', 'Approved', 'Processing'].includes(
          w.status
        )
      )
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);

    const totalEarnings = completedTxns.reduce((acc, t) => acc + Math.abs(Number(t.amount || 0)), 0);
    const pendingCommission = pendingTxns.reduce((acc, t) => acc + Math.abs(Number(t.amount || 0)), 0);
    const availableBalance = Math.max(0, totalEarnings - totalWithdrawals - pendingWithdrawals);

    return {
      availableBalance,
      totalEarnings,
      monthEarnings: state.monthlyEarnings[state.monthlyEarnings.length - 1]?.amount || 12000,
      pendingCommission,
      pendingWithdrawals,
      totalWithdrawals,
      withdrawnToDate: totalWithdrawals,
      minimumWithdrawal: 1000,
      currency: 'INR',
      perCoupleRate: 12000,
    };
  }, [state.transactions, state.withdrawals, state.monthlyEarnings]);

  const stats = useMemo(() => {
    const newAssignments = state.assignments.filter((a) => a.status === 'New').length;
    const pendingAssignments = state.assignments.filter((a) => a.status === 'Pending').length;
    const acceptedAssignments = state.assignments.filter((a) => a.status === 'Accepted').length;
    const activeCouples = state.couples.filter((c) => c.caseStatus !== 'Completed').length;
    const pendingReports = state.couples.filter(
      (c) => c.caseStatus !== 'Completed' && c.reportStatus === 'Report Pending'
    ).length;
    const totalDecided = state.assignments.filter((a) =>
      ['Accepted', 'Declined', 'Completed'].includes(a.status)
    ).length;
    const acceptanceRatePct =
      totalDecided > 0
        ? Math.round(
            ((acceptedAssignments + state.completedCases.length) /
              Math.max(1, totalDecided)) *
              100
          )
        : 94;
    const completionRatePct =
      state.couples.length > 0
        ? Math.round(
            ((state.completedCases.length + 1) / Math.max(1, state.couples.length + 1)) * 100
          )
        : 94;

    return {
      totalAssignments: state.assignments.length,
      newAssignments,
      pendingAssignments,
      acceptedAssignments,
      activeCouples,
      completedCases: state.completedCases.length,
      pendingReports,
      escalationsCount: state.escalations.length,
      totalCommissionEarned: walletSummary.totalEarnings,
      availableWalletBalance: walletSummary.availableBalance,
      performance: {
        acceptanceRate: `${Math.min(100, acceptanceRatePct)}%`,
        completionRate: `${Math.min(100, Math.max(85, completionRatePct))}%`,
        avgResponseTime: '4 mins',
        reportQuality: '4.9 / 5',
        coupleSatisfaction: '4.8 / 5',
        reputationScore: '4.8 / 5',
        successRate: '94%',
      },
    };
  }, [state.assignments, state.couples, state.completedCases, state.escalations, walletSummary]);

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const acceptAssignment = (assignmentId) => {
    const today = new Date().toISOString().slice(0, 10);
    const target = state.assignments.find((a) => a.id === assignmentId);
    if (!target) return;

    syncGuardianAssignmentStatus({
      assignmentId,
      coupleId: target.coupleId,
      coupleNames: target.coupleNames,
      status: 'Accepted',
    });

    setState((prev) => {
      const existsCouple = prev.couples.some((c) => c.id === target.coupleId);
      const addedCouple = existsCouple
        ? prev.couples
        : [
            {
              id: target.coupleId,
              assignmentId: target.id,
              caseId: target.caseId || `CASE-${Math.floor(308 + Math.random() * 680)}`,
              coupleNames: target.coupleNames,
              partnerA: { ...target.partnerA, phone: '+91 98200 10101', email: 'partnerA@demo.example' },
              partnerB: { ...target.partnerB, phone: '+91 98200 20202', email: 'partnerB@demo.example' },
              location: target.location,
              religion: target.religion || 'Hindu',
              languages: target.languages || ['English', 'Hindi'],
              suitabilityScore: target.suitabilityScore || 94,
              matchDate: target.matchDate || target.engagementDate,
              engagementDate: target.engagementDate,
              assignedDate: target.assignedDate || today,
              assignmentStatus: 'Accepted',
              caseStatus: 'Counselling In Progress',
              reportStatus: 'Report Pending',
              followUpStatus: 'Scheduled',
              lastContactDate: today,
              nextFollowUpDate: today,
              notes: [],
              timeline: [
                { step: 'Engagement Accepted', date: target.engagementDate || today, status: 'Completed' },
                { step: 'Guardian Assigned', date: target.assignedDate || today, status: 'Completed' },
                { step: 'Guardian Accepted Assignment', date: today, status: 'Completed' },
                { step: 'Guardian Contacted Couple', date: 'Pending', status: 'Pending' },
                { step: 'Counselling / Guidance', date: 'In Progress', status: 'In Progress' },
                { step: 'Progress Report Submitted', date: 'Pending', status: 'Pending' },
                { step: 'Verification Review', date: 'Awaiting Report', status: 'Pending' },
              ],
            },
            ...prev.couples,
          ];

      return {
        ...prev,
        assignments: prev.assignments.map((a) =>
          a.id === assignmentId ? { ...a, status: 'Accepted' } : a
        ),
        couples: addedCouple,
        activities: [
          {
            id: `ACT-${Date.now()}`,
            title: `Accepted Assignment (${target.id})`,
            detail: `${target.coupleNames} added to My Couples & Active Cases.`,
            time: 'Just now',
          },
          ...prev.activities,
        ],
      };
    });
  };

  const declineAssignment = (assignmentId, reason) => {
    const target = state.assignments.find((a) => a.id === assignmentId);
    if (!target) return;

    syncGuardianAssignmentStatus({
      assignmentId,
      coupleId: target.coupleId,
      coupleNames: target.coupleNames,
      status: 'Declined',
    });

    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'Declined',
              declineReason: reason,
              reallocatedTo: 'Dr. Kavita Iyer (GRD-2095)',
            }
          : a
      ),
      notifications: [
        {
          id: `NOTIF-${Date.now()}`,
          category: 'Assignment Updates',
          title: `Assignment ${target.id} Re-allocated`,
          message: `Declined reason recorded. Re-routed to next eligible Guardian: Dr. Kavita Iyer (GRD-2095).`,
          time: 'Just now',
          read: false,
          link: '/guardian/assignments',
        },
        ...prev.notifications,
      ],
      activities: [
        {
          id: `ACT-${Date.now()}`,
          title: `Declined Assignment (${target.id})`,
          detail: `${target.coupleNames} auto-routed to next eligible Guardian.`,
          time: 'Just now',
        },
        ...prev.activities,
      ],
    }));
  };

  const contactCouple = (coupleId, { method = 'Video Call', summary = '' } = {}) => {
    const today = new Date().toISOString().slice(0, 10);
    const couple = state.couples.find((c) => c.id === coupleId);
    if (!couple) return;
    const noteText =
      String(summary || '').trim() || `Contacted ${couple.coupleNames} via ${method} for scheduled alignment guidance.`;

    setState((prev) => ({
      ...prev,
      couples: prev.couples.map((c) => {
        if (c.id !== coupleId) return c;
        const updatedTimeline = (c.timeline || []).map((t) =>
          t.step === 'Guardian Contacted Couple' && t.status !== 'Completed'
            ? { ...t, status: 'Completed', date: today }
            : t
        );
        return {
          ...c,
          lastContactDate: today,
          caseStatus: c.caseStatus === 'Contact Pending' ? 'Contacted' : c.caseStatus,
          timeline: updatedTimeline,
          notes: [
            {
              id: `NOTE-${Date.now()}`,
              date: today,
              createdAt: today,
              author: prev.profile.fullName,
              text: `[${method}] ${noteText}`,
            },
            ...(c.notes || []),
          ],
        };
      }),
      activities: [
        {
          id: `ACT-${Date.now()}`,
          title: `Contacted Couple (${method})`,
          detail: `${couple.coupleNames} — logged in Timeline & Notes.`,
          time: 'Just now',
        },
        ...prev.activities,
      ],
    }));
  };

  const completeAssignment = (coupleId, completionNote = '') => {
    const today = new Date().toISOString().slice(0, 10);
    const couple = state.couples.find((c) => c.id === coupleId);
    if (!couple) return;

    syncGuardianAssignmentStatus({
      assignmentId: couple.assignmentId,
      coupleId: couple.id,
      coupleNames: couple.coupleNames,
      status: 'Completed',
    });

    setState((prev) => {
      const alreadyArchived = prev.completedCases.some(
        (cc) => cc.id === couple.id || cc.assignmentId === couple.assignmentId
      );
      const latestReport = prev.reports.find((r) => r.coupleId === couple.id);
      const nextCompleted = alreadyArchived
        ? prev.completedCases
        : [
            normalizeCompletedCase({
              id: `CMP-${Date.now()}`,
              caseId: couple.caseId,
              assignmentId: couple.assignmentId,
              coupleNames: couple.coupleNames,
              partnerAPhoto: couple.partnerA?.photo,
              partnerBPhoto: couple.partnerB?.photo,
              location: couple.location,
              assignmentDate: couple.assignedDate,
              completionDate: today,
              finalReportId: latestReport?.id || 'RPT-FINAL',
              finalReportStatus:
                couple.reportStatus === 'Submitted' ? 'Submitted • Completed' : 'Completed',
              commissionAmount: Number(couple.commissionEarned || 12000),
              commissionStatus: couple.commissionEarned ? 'Paid to Wallet' : 'Pending Verification',
              summary:
                completionNote.trim() ||
                'Couple alignment sessions and required milestone reporting completed cleanly.',
            }),
            ...prev.completedCases,
          ];

      return {
        ...prev,
        assignments: prev.assignments.map((a) =>
          a.id === couple.assignmentId ? { ...a, status: 'Completed' } : a
        ),
        couples: prev.couples.map((c) =>
          c.id === coupleId
            ? {
                ...c,
                assignmentStatus: 'Completed',
                caseStatus: 'Completed',
                completedAt: today,
                timeline: (c.timeline || []).map((t) => ({
                  ...t,
                  status: 'Completed',
                  date: t.date && !['Pending', 'Awaiting Report'].includes(t.date) ? t.date : today,
                })),
              }
            : c
        ),
        completedCases: nextCompleted,
        activities: [
          {
            id: `ACT-${Date.now()}`,
            title: `Completed Assignment (${couple.assignmentId})`,
            detail: `${couple.coupleNames} archived to Completed Cases.`,
            time: 'Just now',
          },
          ...prev.activities,
        ],
      };
    });
  };

  const addCoupleNote = (coupleId, text) => {
    const clean = String(text || '').trim();
    if (!clean) return;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      couples: prev.couples.map((c) =>
        c.id === coupleId
          ? {
              ...c,
              notes: [
                {
                  id: `NOTE-${Date.now()}`,
                  date: today,
                  createdAt: today,
                  author: prev.profile.fullName,
                  text: clean,
                },
                ...(c.notes || []),
              ],
            }
          : c
      ),
    }));
  };

  const editCoupleNote = (coupleId, noteId, newText) => {
    const clean = String(newText || '').trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      couples: prev.couples.map((c) =>
        c.id === coupleId
          ? {
              ...c,
              notes: (c.notes || []).map((n) => (n.id === noteId ? { ...n, text: clean } : n)),
            }
          : c
      ),
    }));
  };

  const updateFollowUp = (coupleId, nextFollowUpDate, followUpStatus, caseStatusUpdate) => {
    setState((prev) => ({
      ...prev,
      couples: prev.couples.map((c) =>
        c.id === coupleId
          ? {
              ...c,
              ...(nextFollowUpDate ? { nextFollowUpDate } : {}),
              ...(followUpStatus ? { followUpStatus } : {}),
              ...(caseStatusUpdate ? { caseStatus: caseStatusUpdate } : {}),
            }
          : c
      ),
    }));
  };

  const submitReport = (reportPayload) => {
    const reportId = `RPT-${Math.floor(705 + Math.random() * 290)}`;
    const today = new Date().toISOString().slice(0, 10);
    const couple = state.couples.find(
      (c) => c.id === reportPayload.coupleId || c.assignmentId === reportPayload.coupleId
    );
    const newReport = {
      id: reportId,
      coupleId: couple?.id || reportPayload.coupleId,
      assignmentId: reportPayload.assignmentId || couple?.assignmentId || 'ASN-DEMO',
      coupleNames: couple?.coupleNames || reportPayload.coupleNames || 'Assigned Couple',
      submittedDate: today,
      ...reportPayload,
      status: 'Submitted to Verification',
    };

    publishGuardianReportToSharedQueue(
      newReport,
      couple || {
        id: newReport.coupleId,
        assignmentId: newReport.assignmentId,
        coupleNames: newReport.coupleNames,
      },
      state.profile
    );

    setState((prev) => ({
      ...prev,
      reports: [newReport, ...prev.reports],
      couples: prev.couples.map((c) => {
        if (c.id !== newReport.coupleId) return c;
        const updatedTimeline = (c.timeline || []).map((step) => {
          if (step.step === 'Counselling / Guidance' || step.step === 'Progress Report Submitted') {
            return { ...step, status: 'Completed', date: today };
          }
          if (step.step === 'Verification Review' && step.status !== 'Completed') {
            return { ...step, status: 'In Progress', date: 'In Queue' };
          }
          return step;
        });
        return {
          ...c,
          lastContactDate: reportPayload.contactDate || c.lastContactDate,
          reportStatus: 'Submitted',
          caseStatus: 'Under Verification',
          timeline: updatedTimeline,
        };
      }),
      activities: [
        {
          id: `ACT-${Date.now()}`,
          title: `Progress Report Submitted (${reportId})`,
          detail: `Submitted evaluation for ${newReport.coupleNames} to Verification Team.`,
          time: 'Just now',
        },
        ...prev.activities,
      ],
    }));

    return reportId;
  };

  const submitEscalation = (payload) => {
    const escId = `ESC-${Math.floor(210 + Math.random() * 780)}`;
    const today = new Date().toISOString().slice(0, 10);
    const couple = state.couples.find((c) => c.id === payload.coupleId);
    const newEsc = {
      id: escId,
      coupleId: payload.coupleId,
      coupleNames: couple?.coupleNames || payload.coupleNames || 'Couple Case',
      category: payload.category,
      priority: payload.priority || 'High',
      description: payload.description,
      supportingNotes: payload.supportingNotes || '',
      submittedDate: today,
      status: 'Open • Escalated',
      verificationStatus: 'Verification Team Notified (Demo)',
    };

    publishGuardianEscalationToSharedQueue(newEsc);

    setState((prev) => ({
      ...prev,
      escalations: [newEsc, ...prev.escalations],
      activities: [
        {
          id: `ACT-${Date.now()}`,
          title: `Escalation Logged (${escId})`,
          detail: `${newEsc.category} forwarded to Verification Team.`,
          time: 'Just now',
        },
        ...prev.activities,
      ],
    }));

    return escId;
  };

  const requestWithdrawal = ({ amount, accountHolder, bankName, accountNumber, ifsc, upiId }) => {
    const wId = `WDR-${Math.floor(420 + Math.random() * 570)}`;
    const today = new Date().toISOString().slice(0, 10);
    const cleanNum = String(accountNumber || '').trim();
    const masked = cleanNum.length >= 4 ? `•••• ${cleanNum.slice(-4)}` : '•••• 4821';
    const newWdr = {
      id: wId,
      date: today,
      requestDate: today,
      amount: Number(amount),
      method: upiId ? 'UPI Transfer (Demo)' : 'Bank Transfer (Demo)',
      accountHolder,
      bankName: bankName || 'Demo Bank',
      accountMasked: masked,
      ifsc: ifsc || '',
      upiId: upiId || '',
      status: 'Pending Admin Review',
    };

    publishWithdrawalToAdminQueue(newWdr, state.profile);

    setState((prev) => ({
      ...prev,
      withdrawals: [newWdr, ...prev.withdrawals],
      transactions: [
        {
          id: `TXN-${Date.now()}`,
          assignmentId: wId,
          date: today,
          type: 'Withdrawal',
          coupleNames: 'Payout Request',
          caseId: wId,
          description: `Withdrawal request (${newWdr.method})`,
          amount: Number(amount),
          status: 'Pending',
        },
        ...prev.transactions,
      ],
    }));

    return wId;
  };

  const markNotificationRead = (id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const deleteNotification = (id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  };

  const updateProfile = (updated) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updated },
    }));
    if (updated.fullName) {
      const parts = String(updated.fullName).trim().split(/\s+/);
      updateSessionUser?.({ firstName: parts[0], lastName: parts.slice(1).join(' ') }, false);
    }
  };

  const updateSettings = (section, key, value) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [section]: {
          ...prev.settings[section],
          [key]: value,
        },
      },
      ...(section === 'availability' && key === 'acceptingNewAssignments'
        ? { profile: { ...prev.profile, acceptingNewAssignments: Boolean(value) } }
        : {}),
    }));
  };

  const resetGuardianDemoData = () => {
    const fresh = buildInitialGuardianState();
    setState(fresh);
    try {
      window.localStorage.setItem(GUARDIAN_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const value = {
    profile: state.profile,
    assignments: state.assignments,
    couples: state.couples,
    reports: state.reports,
    escalations: state.escalations,
    completedCases: state.completedCases,
    monthlyEarnings: state.monthlyEarnings,
    transactions: state.transactions,
    withdrawals: state.withdrawals,
    notifications: state.notifications,
    activities: state.activities,
    settings: state.settings,
    walletSummary,
    stats,
    unreadNotificationsCount,
    globalSearchQuery,
    setGlobalSearchQuery,
    loading: false,
    error: '',
    refreshGuardianData: syncFromShared,
    acceptAssignment,
    declineAssignment,
    addCoupleNote,
    editCoupleNote,
    updateFollowUp,
    contactCouple,
    completeAssignment,
    submitReport,
    submitEscalation,
    requestWithdrawal,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    updateProfile,
    updateSettings,
    resetDemoData: resetGuardianDemoData,
    resetGuardianDemoData,
  };

  return <GuardianContext.Provider value={value}>{children}</GuardianContext.Provider>;
}

export function useGuardian() {
  const ctx = useContext(GuardianContext);
  if (!ctx) {
    throw new Error('useGuardian must be used inside GuardianProvider');
  }
  return ctx;
}
