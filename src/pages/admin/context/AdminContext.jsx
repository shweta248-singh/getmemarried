import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  INITIAL_ADMIN_AUDIT_LOGS,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PROFILE,
  INITIAL_ADMIN_SETTINGS,
  INITIAL_ADMIN_USERS,
  INITIAL_COMPLAINTS,
  INITIAL_DEMO_REVENUE_ENTRIES,
  INITIAL_PLATFORM_MATCHES,
} from '../../../data/adminMockData';
import {
  INITIAL_GUARDIAN_ASSIGNMENTS,
  INITIAL_GUARDIAN_COUPLES,
  INITIAL_ESCALATIONS,
  INITIAL_GUARDIAN_PROFILE,
  INITIAL_GUARDIAN_REPORTS,
  INITIAL_WALLET_TRANSACTIONS,
  INITIAL_WITHDRAWALS,
} from '../../../data/guardianMockData';
import {
  INITIAL_VERIFICATION_CASES,
  INITIAL_VERIFICATION_INVESTIGATIONS,
  INITIAL_VERIFICATION_OFFICER,
  INITIAL_VERIFICATION_WALLET_TRANSACTIONS,
  INITIAL_VERIFICATION_WITHDRAWALS,
  VERIFICATION_DEMO_COMMISSION_RULE,
} from '../../../data/verificationMockData';
import {
  SHARED_WORKFLOW_EVENT,
  loadSharedWorkflowState,
  markAdminNotifsSyncedToAdmin,
  recordAdminVerificationOverride,
  recordAdminWithdrawalDecision,
  resetSharedWorkflowState,
  saveCommissionRulesToShared,
  updateAccountStatusInShared,
} from '../../../services/sharedDemoWorkflow';
import {
  loadGuardianApplicationsStore,
  saveGuardianApplicationsStore,
} from '../../../services/guardianApplicationService';
import { useAuth } from '../../../context/AuthContext';

const AdminContext = createContext(null);
export const ADMIN_STORAGE_KEY = 'gmm_admin_demo_v1';

const INITIAL_COMMISSION_RULES = [
  {
    id: 'RULE-GRD-001',
    name: 'Guardian Couple Alignment Fee (Demo)',
    role: 'Guardian',
    applicableActivity: 'Verification Approval per Couple',
    commissionType: 'Fixed INR',
    amountOrRate: 2500,
    effectiveStatus: 'Active',
    effectiveDate: '2026-01-01',
  },
  {
    id: 'RULE-VRF-001',
    name: 'Verification Case Approval Fee (Demo)',
    role: 'Verification Team',
    applicableActivity: 'Verification Case Approved',
    commissionType: 'Fixed INR',
    amountOrRate: VERIFICATION_DEMO_COMMISSION_RULE.perApprovedVerificationAmount || 1200,
    effectiveStatus: 'Active',
    effectiveDate: '2026-01-01',
  },
];

function buildInitialAdminState() {
  return {
    adminProfile: INITIAL_ADMIN_PROFILE,
    users: INITIAL_ADMIN_USERS,
    matches: INITIAL_PLATFORM_MATCHES,
    complaints: INITIAL_COMPLAINTS,
    commissionRules: INITIAL_COMMISSION_RULES,
    revenueEntries: INITIAL_DEMO_REVENUE_ENTRIES,
    auditLogs: INITIAL_ADMIN_AUDIT_LOGS,
    notifications: INITIAL_ADMIN_NOTIFICATIONS,
    settings: INITIAL_ADMIN_SETTINGS,
    deletedUserIds: [],
  };
}

function loadAdminDemoState() {
  try {
    const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.adminProfile) {
        return { ...buildInitialAdminState(), ...parsed };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return buildInitialAdminState();
}

function safeReadJson(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function AdminProvider({ children }) {
  const { updateSessionUser } = useAuth();
  const [state, setState] = useState(loadAdminDemoState);
  const [sharedVersion, setSharedVersion] = useState(0);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const refreshAdminData = useCallback(() => {
    const shared = loadSharedWorkflowState();
    setState((prev) => {
      let changed = false;
      let nextUsers = [...prev.users];
      let nextComplaints = [...prev.complaints];
      let nextNotifs = [...prev.notifications];

      // 1. Registered Dater users synced into shared store
      const syncedUsers = shared.registeredUsers || [];
      syncedUsers.forEach((su) => {
        if (
          !prev.deletedUserIds.includes(su.id) &&
          !nextUsers.some((u) => u.email.toLowerCase() === String(su.email || '').toLowerCase())
        ) {
          changed = true;
          nextUsers.unshift(su);
        }
      });

      // 2. Complaints submitted from Dater Panel
      const sharedComplaints = shared.complaintsQueue || [];
      sharedComplaints.forEach((sc) => {
        if (!nextComplaints.some((c) => c.id === sc.id)) {
          changed = true;
          nextComplaints.unshift(sc);
        }
      });

      // 3. Admin notifications
      const unsyncedAdminNotifs = (shared.adminNotificationsQueue || []).filter(
        (n) => !n.syncedToAdminPanel && !nextNotifs.some((en) => en.id === n.id)
      );
      if (unsyncedAdminNotifs.length > 0) {
        changed = true;
        nextNotifs = [...unsyncedAdminNotifs, ...nextNotifs];
        markAdminNotifsSyncedToAdmin(unsyncedAdminNotifs.map((n) => n.id));
      }

      if (!changed) return prev;
      return {
        ...prev,
        users: nextUsers,
        complaints: nextComplaints,
        notifications: nextNotifs,
      };
    });
    setSharedVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    refreshAdminData();
    const handler = () => refreshAdminData();
    window.addEventListener(SHARED_WORKFLOW_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SHARED_WORKFLOW_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, [refreshAdminData]);

  // Aggregate live browser localStorage state across Guardian + Verification + Shared workflow
  const aggregated = useMemo(() => {
    void sharedVersion;
    const shared = loadSharedWorkflowState();
    const guardianDemo = safeReadJson('gmm_guardian_demo_v1', null) || {};
    const verificationDemo = safeReadJson('gmm_verification_demo_v1', null) || {};

    const guardianProfile = guardianDemo.profile || INITIAL_GUARDIAN_PROFILE;
    const guardianAssignments = guardianDemo.assignments || INITIAL_GUARDIAN_ASSIGNMENTS;
    const guardianCouples = guardianDemo.couples || INITIAL_GUARDIAN_COUPLES;
    const guardianReports = guardianDemo.reports || INITIAL_GUARDIAN_REPORTS;
    const guardianEscalations = guardianDemo.escalations || INITIAL_ESCALATIONS;
    const guardianTransactions = guardianDemo.transactions || INITIAL_WALLET_TRANSACTIONS;
    const guardianWithdrawals = guardianDemo.withdrawals || INITIAL_WITHDRAWALS;

    const officerProfile = verificationDemo.officerProfile || INITIAL_VERIFICATION_OFFICER;
    const verificationCasesRaw = verificationDemo.cases || INITIAL_VERIFICATION_CASES;
    const verificationInvestigations =
      verificationDemo.investigations || INITIAL_VERIFICATION_INVESTIGATIONS;
    const verificationTransactions =
      verificationDemo.transactions || INITIAL_VERIFICATION_WALLET_TRANSACTIONS;
    const verificationWithdrawals =
      verificationDemo.withdrawals || INITIAL_VERIFICATION_WITHDRAWALS;

    const overrides = shared.adminVerificationOverrides || [];
    const mergedRawCases = [...verificationCasesRaw];
    (shared.verificationQueue || []).forEach((qc) => {
      const cid = qc.vrfCaseId || qc.id;
      if (cid && !mergedRawCases.some((c) => c.id === cid)) {
        mergedRawCases.unshift({
          id: cid,
          reportId: qc.reportId,
          coupleId: qc.coupleId,
          coupleNames: qc.coupleNames,
          submittedDate: qc.submittedDate,
          status: qc.verificationDecision || qc.status || 'Pending Review',
          guardian: { id: qc.guardianId || 'GRD-2048', name: qc.guardianName || 'Rahul Sharma' },
          assignedOfficer: { id: officerProfile.id, name: officerProfile.fullName },
          guardianReport: { id: qc.reportId, recommendation: qc.recommendation, observations: qc.observations },
        });
      }
    });

    const verificationCases = mergedRawCases.map((c) => {
      const override = overrides.find((o) => o.vrfCaseId === c.id) || c.adminOverride || null;
      const effectiveDecision = override?.overrideDecision || override?.decision;
      return {
        ...c,
        adminOverride: override
          ? { decision: effectiveDecision, reason: override.reason, adminId: override.adminId, date: override.date }
          : null,
        effectiveStatus: effectiveDecision || c.effectiveStatus || c.status,
      };
    });

    const unifiedUsers = state.users.filter((u) => !state.deletedUserIds.includes(u.id));
    const guardianUsers = unifiedUsers.filter((u) => u.role === 'Guardian');
    const officerUsers = unifiedUsers.filter((u) => u.role === 'Verification Team');

    // Compute per-role wallet summaries cleanly
    const isCreditOrCommission = (t) => t.type === 'Commission' || t.type === 'Credit';
    const isSettledCredit = (t) => ['Completed', 'Credited'].includes(t.status);

    const gEarned = guardianTransactions
      .filter((t) => isCreditOrCommission(t) && isSettledCredit(t))
      .reduce((acc, t) => acc + Math.abs(Number(t.amount || 0)), 0);
    const gPaid = guardianWithdrawals
      .filter((w) => w.status === 'Paid')
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);
    const gPending = guardianWithdrawals
      .filter((w) =>
        ['Pending', 'Pending Approval', 'Pending Admin Review', 'Approved', 'Processing'].includes(
          w.status
        )
      )
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);

    const vEarned = verificationTransactions
      .filter((t) => isCreditOrCommission(t) && isSettledCredit(t))
      .reduce((acc, t) => acc + Math.abs(Number(t.amount || 0)), 0);
    const vPaid = verificationWithdrawals
      .filter((w) => w.status === 'Paid')
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);
    const vPending = verificationWithdrawals
      .filter((w) =>
        ['Pending', 'Pending Approval', 'Pending Admin Review', 'Approved', 'Processing'].includes(
          w.status
        )
      )
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);

    const unifiedWallets = [
      {
        userId: guardianProfile.id,
        name: guardianProfile.fullName,
        userName: guardianProfile.fullName,
        role: 'Guardian',
        totalEarnings: gEarned,
        availableBalance: Math.max(0, gEarned - gPaid - gPending),
        pendingBalance: gPending,
        totalWithdrawals: gPaid,
      },
      {
        userId: officerProfile.id,
        name: officerProfile.fullName,
        userName: officerProfile.fullName,
        role: 'Verification Team',
        totalEarnings: vEarned,
        availableBalance: Math.max(0, vEarned - vPaid - vPending),
        pendingBalance: vPending,
        totalWithdrawals: vPaid,
      },
    ];

    const sharedWdrs = [...(shared.adminWithdrawalsQueue || []), ...(shared.withdrawals || [])];
    const sharedVwdrs = shared.verificationWithdrawals || [];

    const mergedWithdrawals = [
      ...sharedWdrs.filter(
        (sw) =>
          !guardianWithdrawals.some((gw) => gw.id === sw.id) &&
          !verificationWithdrawals.some((vw) => vw.id === sw.id)
      ),
      ...guardianWithdrawals.map((w) => ({
        ...w,
        requesterId: guardianProfile.id,
        requesterName: guardianProfile.fullName,
        requesterRole: 'Guardian',
      })),
      ...verificationWithdrawals.map((w) => ({
        ...w,
        requesterId: officerProfile.id,
        requesterName: officerProfile.fullName,
        requesterRole: 'Verification Team',
      })),
    ].map((w) => {
      const override =
        sharedWdrs.find((sw) => sw.id === w.id) || sharedVwdrs.find((sw) => sw.id === w.id);
      return override ? { ...w, ...override } : w;
    });

    const unifiedTransactions = [
      ...guardianTransactions.map((t) => ({
        ...t,
        amount: Math.abs(Number(t.amount || 0)),
        user: guardianProfile.fullName,
        role: 'Guardian',
      })),
      ...verificationTransactions.map((t) => ({
        ...t,
        amount: Math.abs(Number(t.amount || 0)),
        user: officerProfile.fullName,
        role: 'Verification Team',
      })),
      ...state.revenueEntries.map((r) => ({
        id: r.id,
        date: r.date,
        user: r.user,
        role: 'Dater',
        type: 'Revenue',
        description: r.description,
        amount: Math.abs(Number(r.amount || 0)),
        status: r.status,
      })),
    ].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const apps = loadGuardianApplicationsStore();
    const pendingGuardianApplications = apps.filter((a) =>
      ['PENDING', 'UNDER_REVIEW', 'NEED_MORE_INFORMATION'].includes(a.status)
    ).length;

    return {
      shared,
      unifiedUsers,
      guardianData: {
        profile: guardianProfile,
        guardians: guardianUsers.map((g) => ({
          ...g,
          joinedDate: g.registrationDate || g.invitedDate || '2026-05-14',
          activeAssignmentsCount: guardianCouples.filter((c) => c.caseStatus !== 'Completed').length,
          completedCasesCount: guardianCouples.filter((c) => c.caseStatus === 'Completed').length,
          totalAssignmentsCount: guardianAssignments.length,
          availableBalance: unifiedWallets[0].availableBalance,
          totalEarnings: gEarned,
        })),
        assignments: guardianAssignments,
        couples: guardianCouples,
        reports: guardianReports,
        escalations: guardianEscalations,
        completedCases: guardianCouples.filter((c) => c.caseStatus === 'Completed'),
        wallets: [unifiedWallets[0]],
        withdrawals: mergedWithdrawals.filter((w) => w.requesterRole === 'Guardian'),
      },
      verificationData: {
        officers: officerUsers.map((o) => ({
          ...o,
          activeCasesCount: verificationCases.filter((c) =>
            ['Pending Review', 'In Review', 'Flagged'].includes(c.effectiveStatus)
          ).length,
          approvedCasesCount: verificationCases.filter((c) => c.effectiveStatus === 'Approved').length,
          flaggedCasesCount: verificationCases.filter((c) => c.effectiveStatus === 'Flagged').length,
          availableBalance: unifiedWallets[1].availableBalance,
          totalEarnings: vEarned,
        })),
        cases: verificationCases,
        investigations: verificationInvestigations,
        wallets: [unifiedWallets[1]],
        withdrawals: mergedWithdrawals.filter((w) => w.requesterRole === 'Verification Team'),
      },
      platformEngagements: shared.engagements || [],
      unifiedWallets,
      unifiedWithdrawals: mergedWithdrawals,
      unifiedTransactions,
      pendingGuardianApplications,
    };
  }, [state.users, state.deletedUserIds, state.revenueEntries, sharedVersion]);

  const kpis = useMemo(() => {
    const {
      unifiedUsers,
      guardianData,
      verificationData,
      platformEngagements,
      unifiedWallets,
      unifiedWithdrawals,
      pendingGuardianApplications,
    } = aggregated;

    const totalRevenue = state.revenueEntries.reduce((acc, r) => acc + Number(r.amount || 0), 0);
    const totalCommission = unifiedWallets.reduce((acc, w) => acc + Number(w.totalEarnings || 0), 0);
    const pendingCommission = unifiedWallets.reduce((acc, w) => acc + Number(w.pendingBalance || 0), 0);
    const totalWithdrawals = unifiedWithdrawals
      .filter((w) => w.status === 'Paid')
      .reduce((acc, w) => acc + Number(w.amount || 0), 0);

    return {
      totalUsers: unifiedUsers.length,
      activeUsers: unifiedUsers.filter((u) => u.status === 'Active').length,
      totalDaters: unifiedUsers.filter((u) => u.role === 'Dater').length,
      activeDaters: unifiedUsers.filter((u) => u.role === 'Dater' && u.status === 'Active').length,
      totalGuardians: guardianData.guardians.length,
      verificationOfficers: verificationData.officers.length,
      totalMatches: state.matches.length,
      totalEngagements: platformEngagements.length,
      pendingVerification: verificationData.cases.filter((c) =>
        ['Pending Review', 'In Review', 'More Information Required'].includes(c.effectiveStatus)
      ).length,
      verifiedAccounts: verificationData.cases.filter((c) => c.effectiveStatus === 'Approved').length,
      pendingReports: guardianData.couples.filter((c) => c.reportStatus === 'Report Pending').length,
      openComplaints: state.complaints.filter((c) => c.status !== 'Resolved').length,
      totalRevenue,
      revenueThisMonth: state.revenueEntries.slice(0, 2).reduce((a, r) => a + Number(r.amount || 0), 0),
      totalCommission,
      pendingCommission,
      totalWithdrawals,
      pendingWithdrawalsCount: unifiedWithdrawals.filter((w) =>
        ['Pending', 'Pending Approval', 'Pending Admin Review', 'Approved', 'Processing'].includes(
          w.status
        )
      ).length,
      pendingGuardianApplications,
    };
  }, [aggregated, state.matches.length, state.complaints, state.revenueEntries]);

  const analytics = useMemo(() => {
    const { unifiedUsers, guardianData, verificationData, platformEngagements, unifiedWallets, unifiedTransactions } =
      aggregated;
    const totalA = guardianData.assignments.length;
    const acceptedA = guardianData.assignments.filter((a) => a.status === 'Accepted').length;
    const totalV = Math.max(1, verificationData.cases.length);
    const finalizedV = verificationData.cases.filter((c) =>
      ['Approved', 'Declined'].includes(c.effectiveStatus)
    ).length;

    return {
      user: {
        totalRegistrations: unifiedUsers.length,
        dailyRegistrations: 2,
        activeUsers: kpis.activeUsers,
        inactiveOrSuspended: unifiedUsers.length - kpis.activeUsers,
        trends: [
          { label: 'Daters', value: kpis.totalDaters },
          { label: 'Guardians', value: kpis.totalGuardians },
          { label: 'Officers', value: kpis.verificationOfficers },
          { label: 'Active', value: kpis.activeUsers },
        ],
      },
      relationship: {
        totalLikes: 38,
        totalMatches: state.matches.length,
        totalEngagements: platformEngagements.length,
        matchRatePct: 68,
        engagementAcceptancePct: 84,
      },
      guardian: {
        totalAssignments: totalA,
        pendingAssignments: guardianData.assignments.filter((a) => ['New', 'Pending'].includes(a.status)).length,
        acceptedAssignments: acceptedA,
        completedAssignments: guardianData.completedCases.length,
        acceptanceRatePct: totalA > 0 ? Math.round((acceptedA / totalA) * 100) : 100,
      },
      verification: {
        pendingCases: kpis.pendingVerification,
        approvedCases: kpis.verifiedAccounts,
        declinedCases: verificationData.cases.filter((c) => c.effectiveStatus === 'Declined').length,
        escalatedCases: verificationData.cases.filter((c) => c.effectiveStatus === 'Flagged').length,
        completionRatePct: Math.round((finalizedV / totalV) * 100),
      },
      financial: {
        totalRevenue: kpis.totalRevenue,
        totalCommission: kpis.totalCommission,
        combinedWalletAvailable: unifiedWallets.reduce((a, w) => a + w.availableBalance, 0),
        transactionCount: unifiedTransactions.length,
      },
    };
  }, [aggregated, kpis, state.matches.length]);

  const appendAuditLog = (prevLogs, { action, target, previousStatus, newStatus, reason, referenceId }) => {
    const nextNum = prevLogs.length + 1;
    const now = new Date();
    return [
      {
        id: `AUD-${String(nextNum).padStart(6, '0')}`,
        action,
        adminId: state.adminProfile.id,
        target,
        date: now.toISOString().slice(0, 10),
        time: now.toTimeString().slice(0, 8),
        previousStatus: previousStatus || '—',
        newStatus: newStatus || '—',
        reason: reason || 'Action recorded in Admin Control Centre.',
        referenceId: referenceId || target,
      },
      ...prevLogs,
    ];
  };

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const changeUserStatus = (userId, nextStatus, reason) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    updateAccountStatusInShared({ userId, status: nextStatus, reason, adminId: state.adminProfile.id });
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)),
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: `Changed User Status to ${nextStatus}`,
        target: `${target.fullName} (${target.id})`,
        previousStatus: target.status,
        newStatus: nextStatus,
        reason,
        referenceId: target.id,
      }),
    }));
  };

  const editUserDetails = (userId, updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: 'Updated User Profile Details',
        target: userId,
        previousStatus: 'Active',
        newStatus: 'Updated',
        reason: 'Administrative profile edit',
        referenceId: userId,
      }),
    }));
  };

  const deleteUserAccount = (userId, reason) => {
    const target = state.users.find((u) => u.id === userId);
    setState((prev) => ({
      ...prev,
      deletedUserIds: [...prev.deletedUserIds, userId],
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: 'Removed Account (Soft Delete)',
        target: target ? `${target.fullName} (${userId})` : userId,
        previousStatus: target?.status || 'Active',
        newStatus: 'Deleted',
        reason,
        referenceId: userId,
      }),
    }));
  };

  const addUserAdminNote = (userId, noteText) => {
    const clean = String(noteText || '').trim();
    if (!clean) return;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              notes: [
                ...(u.notes || []),
                {
                  id: `UNOTE-${Date.now()}`,
                  author: prev.adminProfile.fullName,
                  date: today,
                  text: clean,
                },
              ],
            }
          : u
      ),
    }));
  };

  const addComplaintNote = (complaintId, text) => {
    const clean = String(text || '').trim();
    if (!clean) return;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === complaintId
          ? {
              ...c,
              notes: [
                ...(c.notes || []),
                { id: `CNOTE-${Date.now()}`, author: prev.adminProfile.fullName, date: today, text: clean },
              ],
            }
          : c
      ),
    }));
  };

  const updateComplaintStatus = (complaintId, newStatus, reason, suspendReported = false) => {
    const target = state.complaints.find((c) => c.id === complaintId);
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === complaintId ? { ...c, status: newStatus, resolution: reason } : c
      ),
      users:
        suspendReported && target?.reportedUserId
          ? prev.users.map((u) =>
              u.id === target.reportedUserId ? { ...u, status: 'Suspended' } : u
            )
          : prev.users,
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: `Complaint Updated to ${newStatus}`,
        target: complaintId,
        previousStatus: target?.status || 'Open',
        newStatus,
        reason,
        referenceId: complaintId,
      }),
    }));
  };

  const overrideVerificationDecision = ({ vrfCaseId, overrideDecision, reason }) => {
    const targetCase = aggregated.verificationData.cases.find((c) => c.id === vrfCaseId);
    recordAdminVerificationOverride({
      vrfCaseId,
      reportId: targetCase?.reportId,
      coupleId: targetCase?.coupleId,
      originalDecision: targetCase?.status || 'Pending Review',
      overrideDecision,
      reason,
      adminId: state.adminProfile.id,
    });
    setState((prev) => ({
      ...prev,
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: `Verification Case Override (${overrideDecision})`,
        target: vrfCaseId,
        previousStatus: targetCase?.status || 'Pending Review',
        newStatus: overrideDecision,
        reason,
        referenceId: vrfCaseId,
      }),
    }));
    setSharedVersion((v) => v + 1);
  };

  const saveCommissionRule = (ruleInput) => {
    const id = ruleInput.id || `RULE-${Date.now()}`;
    const nextRule = {
      ...ruleInput,
      id,
      amountOrRate: Number(ruleInput.amountOrRate),
      effectiveStatus: ruleInput.effectiveStatus || 'Active',
      effectiveDate: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const exists = prev.commissionRules.some((r) => r.id === id);
      const nextRules = exists
        ? prev.commissionRules.map((r) => (r.id === id ? nextRule : r))
        : [nextRule, ...prev.commissionRules];
      saveCommissionRulesToShared(nextRules);
      return {
        ...prev,
        commissionRules: nextRules,
        auditLogs: appendAuditLog(prev.auditLogs, {
          action: exists ? 'Updated Commission Rule' : 'Created Commission Rule',
          target: `${nextRule.name} (${id})`,
          previousStatus: '—',
          newStatus: nextRule.effectiveStatus,
          reason: `Rule set to ₹${nextRule.amountOrRate}`,
          referenceId: id,
        }),
      };
    });
  };

  const toggleCommissionRuleStatus = (ruleId) => {
    setState((prev) => {
      const nextRules = prev.commissionRules.map((r) =>
        r.id === ruleId
          ? { ...r, effectiveStatus: r.effectiveStatus === 'Active' ? 'Paused' : 'Active' }
          : r
      );
      saveCommissionRulesToShared(nextRules);
      return { ...prev, commissionRules: nextRules };
    });
  };

  const processWithdrawalAction = ({ withdrawalId, targetStatus, reason }) => {
    recordAdminWithdrawalDecision({ withdrawalId, status: targetStatus, adminNotes: reason });
    setState((prev) => ({
      ...prev,
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: `Withdrawal ${targetStatus}`,
        target: withdrawalId,
        previousStatus: 'Pending Approval',
        newStatus: targetStatus,
        reason,
        referenceId: withdrawalId,
      }),
    }));
    setSharedVersion((v) => v + 1);
    return { ok: true };
  };

  const provisionStaffAccount = async (role, payload) => {
    const isGuardian = role === 'GUARDIAN' || role === 'Guardian';
    const staffCode = `${isGuardian ? 'GRD' : 'VER'}-${Math.floor(2100 + Math.random() * 7800)}`;
    const today = new Date().toISOString().slice(0, 10);
    const newStaff = {
      id: staffCode,
      staffCode,
      fullName: `${payload.firstName} ${payload.lastName}`.trim(),
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      phone: payload.phone,
      role: isGuardian ? 'Guardian' : 'Verification Team',
      location: [payload.city, payload.state].filter(Boolean).join(', ') || 'India',
      title: payload.title || (isGuardian ? 'Certified Marriage & Family Guardian' : 'Verification Officer'),
      experience: payload.experience || '5+ Years Experience',
      languages: Array.isArray(payload.languages) ? payload.languages : ['English', 'Hindi'],
      status: 'Invited',
      invitedDate: today,
      registrationDate: today,
      notes: [],
    };
    setState((prev) => ({
      ...prev,
      users: [newStaff, ...prev.users],
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: `Provisioned ${newStaff.role} Account (Demo)`,
        target: `${newStaff.fullName} (${staffCode})`,
        previousStatus: 'None',
        newStatus: 'Invited',
        reason: 'Created by Super Admin in frontend demo mode',
        referenceId: staffCode,
      }),
    }));
    return { staff: newStaff };
  };

  const resendStaffInvitation = async (staffId) => {
    setState((prev) => ({
      ...prev,
      auditLogs: appendAuditLog(prev.auditLogs, {
        action: 'Resent Staff Invitation (Demo)',
        target: staffId,
        previousStatus: 'Invited',
        newStatus: 'Invited',
        reason: 'Re-sent demo invitation notice',
        referenceId: staffId,
      }),
    }));
    return { ok: true };
  };

  const toggleStaffMember = async (role, id, payload) => {
    const target = state.users.find((u) => u.id === id);
    const nextStatus = payload?.accountStatus === 'SUSPENDED' ? 'Suspended' : 'Active';
    changeUserStatus(id, nextStatus, payload?.reason || 'Toggled by Super Admin');
    return { ...target, status: nextStatus };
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

  const updateAdminProfile = (updates) => {
    setState((prev) => ({
      ...prev,
      adminProfile: { ...prev.adminProfile, ...updates },
    }));
    if (updates.fullName) {
      const parts = String(updates.fullName).trim().split(/\s+/);
      updateSessionUser?.({ firstName: parts[0], lastName: parts.slice(1).join(' ') }, false);
    }
  };

  const updateSettingsSection = (section, key, value) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [section]: {
          ...prev.settings[section],
          [key]: value,
        },
      },
    }));
  };

  // Guardian Recruitment Applications (Frontend-Only Demo Store)
  const loadGuardianApplications = useCallback(async ({ status = 'ALL', search = '', page = 1, limit = 12 } = {}) => {
    const all = loadGuardianApplicationsStore();
    const summary = {
      total: all.length,
      pending: all.filter((a) => a.status === 'PENDING').length,
      underReview: all.filter((a) => a.status === 'UNDER_REVIEW').length,
      approved: all.filter((a) => a.status === 'APPROVED').length,
      rejected: all.filter((a) => a.status === 'REJECTED').length,
      needMoreInformation: all.filter((a) => a.status === 'NEED_MORE_INFORMATION').length,
    };

    const q = String(search || '').trim().toLowerCase();
    const filtered = all.filter((a) => {
      if (status !== 'ALL' && a.status !== status) return false;
      if (!q) return true;
      return (
        a.applicantName.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.applicationReferenceId.toLowerCase().includes(q)
      );
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
    const slice = filtered.slice((page - 1) * limit, page * limit);

    return {
      applications: slice,
      summary,
      pagination: { page, limit, total: filtered.length, totalPages },
    };
  }, []);

  const updateGuardianApplicationStatus = useCallback(
    async (id, { status, adminRemarks = '' }) => {
      const list = loadGuardianApplicationsStore();
      const idx = list.findIndex((a) => a.id === id || a.applicationReferenceId === id);
      if (idx === -1) throw new Error('Application not found.');
      const target = list[idx];
      const nowIso = new Date().toISOString();
      const nextStatus = String(status).toUpperCase();
      const token =
        nextStatus === 'APPROVED' ? `demo-tok-${Date.now().toString(16)}` : target.demoActivationToken;

      const updated = {
        ...target,
        status: nextStatus,
        adminRemarks: adminRemarks || target.adminRemarks,
        reviewedAt: nowIso,
        reviewedBy: {
          id: state.adminProfile.id,
          name: state.adminProfile.fullName,
          email: state.adminProfile.email,
        },
        demoActivationToken: nextStatus === 'REJECTED' ? null : token,
        updatedAt: nowIso,
        history: [
          ...(target.history || []),
          {
            action: nextStatus,
            fromStatus: target.status,
            toStatus: nextStatus,
            note: adminRemarks || `Marked as ${nextStatus}`,
            actorName: state.adminProfile.fullName,
            createdAt: nowIso,
          },
        ],
      };

      const nextList = [...list];
      nextList[idx] = updated;
      saveGuardianApplicationsStore(nextList);

      setState((prev) => ({
        ...prev,
        auditLogs: appendAuditLog(prev.auditLogs, {
          action: `Guardian Application ${nextStatus}`,
          target: `${target.applicantName} (${target.applicationReferenceId})`,
          previousStatus: target.status,
          newStatus: nextStatus,
          reason: adminRemarks || `Transitioned to ${nextStatus}`,
          referenceId: target.applicationReferenceId,
        }),
      }));
      setSharedVersion((v) => v + 1);

      return {
        application: updated,
        message:
          nextStatus === 'APPROVED'
            ? `Approved ${updated.applicantName}. Demo activation link: /guardian/activate-account?token=${token}`
            : `Updated ${updated.applicationReferenceId} to ${nextStatus}.`,
      };
    },
    [state.adminProfile]
  );

  const resetAllDemoState = () => {
    resetSharedWorkflowState();
    const freshAdmin = buildInitialAdminState();
    setState(freshAdmin);
    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(freshAdmin));
      window.localStorage.removeItem('gmm_guardian_demo_v1');
      window.localStorage.removeItem('gmm_verification_demo_v1');
    } catch {
      // Ignore storage clear errors
    }
    setSharedVersion((v) => v + 1);
  };

  const value = {
    adminProfile: state.adminProfile,
    users: aggregated.unifiedUsers,
    unifiedUsers: aggregated.unifiedUsers,
    guardianData: aggregated.guardianData,
    verificationData: aggregated.verificationData,
    platformMatches: state.matches,
    platformEngagements: aggregated.platformEngagements,
    commissionRules: state.commissionRules,
    revenueEntries: state.revenueEntries,
    unifiedWallets: aggregated.unifiedWallets,
    unifiedWithdrawals: aggregated.unifiedWithdrawals,
    unifiedTransactions: aggregated.unifiedTransactions,
    complaints: state.complaints,
    auditLogs: state.auditLogs,
    notifications: state.notifications,
    settings: state.settings,
    kpis,
    analytics,
    unreadNotificationsCount,
    globalSearchQuery,
    setGlobalSearchQuery,
    loading: false,
    error: '',
    refreshAdminData,
    changeUserStatus,
    editUserDetails,
    deleteUserAccount,
    addUserAdminNote,
    addComplaintNote,
    updateComplaintStatus,
    overrideVerificationDecision,
    saveCommissionRule,
    toggleCommissionRuleStatus,
    processWithdrawalAction,
    provisionStaffAccount,
    resendStaffInvitation,
    toggleStaffMember,
    manualAssignGuardian: async () => {},
    reassignVerificationCase: async () => {},
    markNotificationRead,
    markAllNotificationsRead,
    updateAdminProfile,
    updateSettingsSection,
    loadGuardianApplications,
    updateGuardianApplicationStatus,
    resetAllDemoState,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used inside AdminProvider');
  }
  return ctx;
}
