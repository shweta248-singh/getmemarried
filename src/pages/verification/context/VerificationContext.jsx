import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  INITIAL_VERIFICATION_CASES,
  INITIAL_VERIFICATION_INVESTIGATIONS,
  INITIAL_VERIFICATION_NOTIFICATIONS,
  INITIAL_VERIFICATION_OFFICER,
  INITIAL_VERIFICATION_SETTINGS,
  INITIAL_VERIFICATION_WALLET_TRANSACTIONS,
  INITIAL_VERIFICATION_WITHDRAWALS,
  VERIFICATION_DEMO_COMMISSION_RULE,
} from '../../../data/verificationMockData';
import {
  SHARED_WORKFLOW_EVENT,
  loadSharedWorkflowState,
  markVerificationQueueNotifsSynced,
  publishVerificationWithdrawalToAdminQueue,
  recordVerificationDecision,
} from '../../../services/sharedDemoWorkflow';
import { useAuth } from '../../../context/AuthContext';

const VerificationContext = createContext(null);
export const VERIFICATION_STORAGE_KEY = 'gmm_verification_demo_v1';

function buildInitialVerificationState() {
  return {
    officerProfile: INITIAL_VERIFICATION_OFFICER,
    cases: INITIAL_VERIFICATION_CASES,
    investigations: INITIAL_VERIFICATION_INVESTIGATIONS,
    transactions: INITIAL_VERIFICATION_WALLET_TRANSACTIONS,
    withdrawals: INITIAL_VERIFICATION_WITHDRAWALS,
    notifications: INITIAL_VERIFICATION_NOTIFICATIONS,
    settings: INITIAL_VERIFICATION_SETTINGS,
    commissionRule: {
      id: 'RULE-VRF-001',
      name: 'Verification Case Approval Fee',
      amount: VERIFICATION_DEMO_COMMISSION_RULE.perApprovedVerificationAmount || 2500,
      perApprovedVerificationAmount:
        VERIFICATION_DEMO_COMMISSION_RULE.perApprovedVerificationAmount || 2500,
      currencySymbol: VERIFICATION_DEMO_COMMISSION_RULE.currencySymbol || '₹',
      description:
        VERIFICATION_DEMO_COMMISSION_RULE.description ||
        'Credits Verification Officer once per unique case upon Approved decision.',
      minimumWithdrawal: VERIFICATION_DEMO_COMMISSION_RULE.minimumWithdrawal || 1000,
    },
    recentActivities: [
      {
        id: 'VACT-1',
        text: 'Reviewed Guardian Report RPT-701 for Siddharth Verma & Kavya Kapoor.',
        time: '2 hours ago',
      },
      {
        id: 'VACT-2',
        text: 'Completed KYC verification audit for GMM-VRF-000002.',
        time: 'Yesterday',
      },
    ],
  };
}

function normalizeVerificationState(raw) {
  const base = buildInitialVerificationState();
  const merged = { ...base, ...(raw || {}) };
  return {
    ...merged,
    commissionRule: {
      ...base.commissionRule,
      ...(merged.commissionRule || {}),
      perApprovedVerificationAmount:
        merged.commissionRule?.perApprovedVerificationAmount ||
        merged.commissionRule?.amount ||
        base.commissionRule.perApprovedVerificationAmount,
      amount:
        merged.commissionRule?.amount ||
        merged.commissionRule?.perApprovedVerificationAmount ||
        base.commissionRule.amount,
      currencySymbol: merged.commissionRule?.currencySymbol || base.commissionRule.currencySymbol,
      description: merged.commissionRule?.description || base.commissionRule.description,
    },
    transactions: Array.isArray(merged.transactions)
      ? merged.transactions.map((t) => ({
          ...t,
          amount: Math.abs(Number(t.amount || 0)),
        }))
      : base.transactions,
  };
}

function loadVerificationDemoState() {
  try {
    const raw = window.localStorage.getItem(VERIFICATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.officerProfile) {
        return normalizeVerificationState(parsed);
      }
    }
  } catch {
    // Ignore read errors
  }
  return buildInitialVerificationState();
}

export function VerificationProvider({ children }) {
  const { updateSessionUser } = useAuth();
  const [state, setState] = useState(loadVerificationDemoState);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(VERIFICATION_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const syncFromShared = useCallback(() => {
    const shared = loadSharedWorkflowState();
    setState((prev) => {
      let changed = false;
      let nextCases = [...prev.cases];
      let nextInvestigations = [...prev.investigations];
      let nextNotifs = [...prev.notifications];
      let nextWithdrawals = [...prev.withdrawals];

      // 1. Pull newly queued verification cases submitted via Guardian Reports
      const queuedCases = shared.verificationQueue || [];
      const overrides = shared.adminVerificationOverrides || [];
      queuedCases.forEach((qc) => {
        const caseId = qc.vrfCaseId || qc.id;
        if (!caseId) return;
        const matchedOverride = overrides.find((o) => o.vrfCaseId === caseId);
        const existingIdx = nextCases.findIndex((c) => c.id === caseId);

        const mappedCase = {
          id: caseId,
          reportId: qc.reportId,
          assignmentId: qc.assignmentId,
          coupleId: qc.coupleId,
          coupleNames: qc.coupleNames,
          location: qc.location || 'India',
          religion: qc.partnerA?.religion || 'Hindu',
          engagementDate: qc.engagementDate,
          matchDate: qc.matchDate || qc.engagementDate,
          assignedDate: qc.assignedDate,
          submittedDate: qc.submittedDate,
          lastUpdatedDate: qc.reviewedDate || qc.submittedDate,
          status:
            qc.verificationDecision && qc.verificationDecision !== 'Pending Review'
              ? qc.verificationDecision
              : qc.status || 'Pending Review',
          priority: qc.priority || 'Normal',
          assignedOfficer: {
            id: prev.officerProfile.id,
            name: prev.officerProfile.fullName,
          },
          partnerA: qc.partnerA,
          partnerB: qc.partnerB,
          guardian: {
            id: qc.guardianId || 'GRD-2048',
            name: qc.guardianName || 'Rahul Sharma',
            email: qc.guardianEmail || 'rahul.sharma@guardian.getmemarried.example',
            phone: qc.guardianPhone || '+91 98201 44012 (Demo Line)',
            assignedDate: qc.assignedDate || qc.submittedDate,
            experience: 'Certified Marriage & Family Guardian',
          },
          guardianReport: {
            id: qc.reportId,
            contacted: qc.contacted,
            contactDate: qc.contactDate,
            contactMethod: qc.contactMethod,
            relationshipConfirmed: qc.relationshipConfirmed,
            marriageIntentionConfirmed: qc.marriageIntentionConfirmed,
            progressingPositively: qc.progressingPositively,
            counsellingRequired: qc.counsellingRequired,
            concernsPresent: qc.concernsPresent,
            recommendation: qc.recommendation,
            observations: qc.observations,
            counsellingDetails: qc.counsellingDetails,
            concernsRisks: qc.concernsRisks,
            recommendationsText: qc.recommendationsText,
            additionalNotes: qc.additionalNotes,
            submittedDate: qc.submittedDate,
          },
          verificationHistory: [
            {
              id: `VH-${qc.reportId}`,
              action: qc.isResubmission ? 'Guardian Follow-Up Report Submitted' : 'Guardian Report Queued',
              status: qc.status || 'Pending Review',
              officer: qc.guardianName || 'Rahul Sharma',
              date: qc.submittedDate,
              note: qc.observations || 'Progress report synchronized from Guardian Panel.',
            },
          ],
          activityTimeline: [
            {
              id: `ACT-${qc.reportId}`,
              title: 'Report Received from Guardian',
              detail: `${qc.guardianName || 'Rahul Sharma'} submitted ${qc.reportId}`,
              date: qc.submittedDate,
            },
          ],
          ...(matchedOverride
            ? {
                adminOverride: {
                  decision: matchedOverride.overrideDecision,
                  reason: matchedOverride.reason,
                  adminId: matchedOverride.adminId,
                  date: matchedOverride.date,
                },
                effectiveStatus: matchedOverride.overrideDecision,
              }
            : {}),
        };

        if (existingIdx === -1) {
          changed = true;
          nextCases.unshift(mappedCase);
        } else if (matchedOverride && !nextCases[existingIdx].adminOverride) {
          changed = true;
          nextCases[existingIdx] = {
            ...nextCases[existingIdx],
            adminOverride: mappedCase.adminOverride,
            effectiveStatus: mappedOverride.overrideDecision,
          };
        }
      });

      // 2. Pull shared escalations from Guardian Panel
      const escalations = shared.escalationsQueue || [];
      escalations.forEach((esc) => {
        const escId = esc.escalationId || esc.id;
        if (escId && !nextInvestigations.some((i) => i.id === escId)) {
          changed = true;
          nextInvestigations.unshift({
            id: escId,
            caseId: esc.coupleId || 'CPL-501',
            coupleNames: esc.coupleNames || 'Couple Case',
            category: esc.category || 'Guardian Escalation',
            priority: esc.priority || 'High',
            status: esc.status || 'Open',
            openedDate: esc.submittedDate || new Date().toISOString().slice(0, 10),
            summary: esc.description || '',
            notes: [],
          });
        }
      });

      // 3. Notifications emitted for Verification Team
      const unsyncedNotifs = (shared.verificationNotificationsQueue || []).filter(
        (n) => !n.syncedToVerificationPanel && !nextNotifs.some((en) => en.id === n.id)
      );
      if (unsyncedNotifs.length > 0) {
        changed = true;
        nextNotifs = [
          ...unsyncedNotifs.map((n) => ({
            id: n.id,
            category: n.category || 'Verification Queue',
            title: n.title,
            message: n.message,
            time: n.time || 'Just now',
            read: false,
            link: n.link || '/verification/requests',
          })),
          ...nextNotifs,
        ];
        markVerificationQueueNotifsSynced(unsyncedNotifs.map((n) => n.id));
      }

      // 4. Withdrawal payout updates from Admin
      const sharedWdrs = shared.adminWithdrawalsQueue || [];
      nextWithdrawals = nextWithdrawals.map((w) => {
        const match = sharedWdrs.find((sw) => sw.id === w.id);
        if (match && match.status !== w.status) {
          changed = true;
          return { ...w, status: match.status, adminNotes: match.adminNotes || w.adminNotes };
        }
        return w;
      });

      if (!changed) return prev;
      return {
        ...prev,
        cases: nextCases,
        investigations: nextInvestigations,
        notifications: nextNotifs,
        withdrawals: nextWithdrawals,
      };
    });
  }, []);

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

  const guardianReports = useMemo(() => {
    return state.cases
      .filter((c) => Boolean(c.guardianReport))
      .map((c) => ({
        id: c.reportId || c.guardianReport.reportId || `RPT-${c.id.slice(-3)}`,
        caseId: c.id,
        coupleId: c.coupleId,
        coupleNames: c.coupleNames,
        guardianName: c.guardian?.name || 'Rahul Sharma',
        submittedDate: c.submittedDate,
        caseStatus: c.status,
        ...c.guardianReport,
      }));
  }, [state.cases]);

  const walletSummary = useMemo(() => {
    const isCreditTxn = (t) => t.type === 'Commission' || t.type === 'Credit';
    const isSettled = (t) => ['Completed', 'Credited'].includes(t.status);
    const totalEarnings = state.transactions
      .filter((t) => isCreditTxn(t) && isSettled(t))
      .reduce((acc, t) => acc + Math.abs(Number(t.amount || 0)), 0);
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
    const availableBalance = Math.max(0, totalEarnings - totalWithdrawals - pendingWithdrawals);
    const pendingCasesCount = state.cases.filter((c) =>
      ['Pending Review', 'In Review', 'More Information Required'].includes(c.status)
    ).length;
    const rate =
      state.commissionRule?.perApprovedVerificationAmount || state.commissionRule?.amount || 2500;

    return {
      availableBalance,
      totalEarnings,
      totalCommission: totalEarnings,
      monthEarnings: rate * 2,
      pendingEarnings: pendingCasesCount * rate,
      pendingWithdrawals,
      totalWithdrawals,
      withdrawnToDate: totalWithdrawals,
      minimumWithdrawal: state.commissionRule?.minimumWithdrawal || 1000,
      perCaseRate: rate,
      currency: 'INR',
    };
  }, [state.transactions, state.withdrawals, state.cases, state.commissionRule]);

  const stats = useMemo(() => {
    const pendingVerification = state.cases.filter((c) => c.status === 'Pending Review').length;
    const inReviewCount = state.cases.filter((c) => c.status === 'In Review').length;
    const approvedCases = state.cases.filter((c) => c.status === 'Approved').length;
    const declinedVerification = state.cases.filter((c) => c.status === 'Declined').length;
    const moreInfoCount = state.cases.filter(
      (c) => c.status === 'More Information Required'
    ).length;
    const flaggedCases = state.cases.filter((c) => c.status === 'Flagged').length;
    const openInvestigations = state.investigations.filter(
      (i) => i.status === 'Open' || i.status === 'Under Investigation'
    ).length;

    return {
      totalCases: state.cases.length,
      pendingRequests: pendingVerification,
      pendingVerification,
      inReviewCount,
      activeCases: pendingVerification + inReviewCount + moreInfoCount + flaggedCases,
      approvedCount: approvedCases,
      approvedCases,
      verifiedAccounts: approvedCases,
      declinedCount: declinedVerification,
      declinedVerification,
      completedVerification: approvedCases + declinedVerification,
      moreInfoCount,
      flaggedCount: flaggedCases,
      flaggedCases,
      activeInvestigations: openInvestigations,
      openInvestigations,
      guardianReportsCount: guardianReports.length,
      commissionEarned: walletSummary.totalEarnings,
      walletBalance: walletSummary.availableBalance,
    };
  }, [state.cases, state.investigations, guardianReports.length, walletSummary]);

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const claimCase = (caseId) => {
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              status: c.status === 'Pending Review' ? 'In Review' : c.status,
              assignedOfficer: {
                id: prev.officerProfile.id,
                name: prev.officerProfile.fullName,
              },
            }
          : c
      ),
    }));
  };

  const addCaseOfficerNote = (caseId, noteText) => {
    const clean = String(noteText || '').trim();
    if (!clean) return;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      cases: prev.cases.map((c) =>
        c.id === caseId
          ? {
              ...c,
              officerNotes: [
                {
                  id: `ONOTE-${Date.now()}`,
                  date: today,
                  officer: prev.officerProfile.fullName,
                  text: clean,
                },
                ...(c.officerNotes || []),
              ],
              activityTimeline: [
                {
                  id: `ACT-${Date.now()}`,
                  title: 'Officer Audit Note Added',
                  detail: clean,
                  date: today,
                },
                ...(c.activityTimeline || []),
              ],
            }
          : c
      ),
    }));
  };

  const makeVerificationDecision = ({ caseId, decision, note }) => {
    const targetCase = state.cases.find((c) => c.id === caseId);
    if (!targetCase) {
      return { ok: false, error: 'Verification case not found.' };
    }

    const today = new Date().toISOString().slice(0, 10);
    const amount = state.commissionRule.amount || 1200;
    const alreadyCredited =
      targetCase.commissionCredited ||
      state.transactions.some((t) => t.caseId === caseId && t.type === 'Commission');

    recordVerificationDecision({
      vrfCaseId: targetCase.id,
      reportId: targetCase.reportId,
      coupleId: targetCase.coupleId,
      assignmentId: targetCase.assignmentId,
      coupleNames: targetCase.coupleNames,
      decision,
      reviewerNotes: String(note || '').trim(),
      officerName: state.officerProfile.fullName,
      officerId: state.officerProfile.id,
      commissionAmount: amount,
    });

    setState((prev) => {
      const shouldCredit = decision === 'Approved' && !alreadyCredited;
      const nextTransactions = shouldCredit
        ? [
            {
              id: `VTXN-${Date.now()}`,
              date: today,
              type: 'Commission',
              coupleNames: targetCase.coupleNames,
              caseId: targetCase.id,
              description: `Verification case approved (${targetCase.id})`,
              amount,
              status: 'Completed',
            },
            ...prev.transactions,
          ]
        : prev.transactions;

      return {
        ...prev,
        cases: prev.cases.map((c) =>
          c.id === caseId
            ? {
                ...c,
                status: decision,
                decision,
                decisionReason: String(note || '').trim(),
                decisionDate: today,
                lastUpdatedDate: today,
                commissionCredited: c.commissionCredited || shouldCredit,
                decisionHistory: [
                  ...(c.decisionHistory || []),
                  {
                    date: today,
                    decision,
                    officer: prev.officerProfile.fullName,
                    note: String(note || '').trim(),
                  },
                ],
              }
            : c
        ),
        transactions: nextTransactions,
        recentActivities: [
          {
            id: `VACT-${Date.now()}`,
            text: `Recorded ${decision} on ${targetCase.id} (${targetCase.coupleNames}).`,
            time: 'Just now',
          },
          ...prev.recentActivities,
        ],
      };
    });

    return { ok: true, shouldCreditCommission: decision === 'Approved' && !alreadyCredited };
  };

  const createInvestigation = (payload) => {
    const invId = `INV-${Math.floor(310 + Math.random() * 680)}`;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      investigations: [
        {
          id: invId,
          caseId: payload.caseId || 'GMM-VRF-000003',
          coupleNames: payload.coupleNames || 'Assigned Couple',
          category: payload.category || 'Document Discrepancy',
          priority: payload.priority || 'High',
          status: 'Open',
          openedDate: today,
          summary: payload.summary || payload.description || '',
          notes: [],
        },
        ...prev.investigations,
      ],
    }));
    return invId;
  };

  const addInvestigationNote = (investigationId, noteText) => {
    const clean = String(noteText || '').trim();
    if (!clean) return;
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      investigations: prev.investigations.map((inv) =>
        inv.id === investigationId
          ? {
              ...inv,
              notes: [
                ...(inv.notes || []),
                {
                  id: `INOTE-${Date.now()}`,
                  date: today,
                  author: prev.officerProfile.fullName,
                  text: clean,
                },
              ],
            }
          : inv
      ),
    }));
  };

  const updateInvestigationStatus = (investigationId, status, resolutionNote) => {
    setState((prev) => ({
      ...prev,
      investigations: prev.investigations.map((inv) =>
        inv.id === investigationId
          ? {
              ...inv,
              status,
              ...(resolutionNote ? { resolution: resolutionNote } : {}),
            }
          : inv
      ),
    }));
  };

  const requestWithdrawal = ({ amount, method, accountHolder, accountNumber, ifsc, upiId }) => {
    const numAmount = Number(amount);
    if (!Number.isFinite(numAmount) || numAmount <= 0) {
      return { ok: false, error: 'Please enter a valid withdrawal amount.' };
    }
    if (numAmount > walletSummary.availableBalance) {
      return { ok: false, error: 'Withdrawal amount exceeds available balance.' };
    }
    const wId = `VWDR-${Math.floor(510 + Math.random() * 480)}`;
    const today = new Date().toISOString().slice(0, 10);
    const cleanNum = String(accountNumber || '').trim();
    const masked = cleanNum.length >= 4 ? `•••• ${cleanNum.slice(-4)}` : '•••• 7732';

    const newWdr = {
      id: wId,
      date: today,
      requestDate: today,
      amount: numAmount,
      method: method || (upiId ? 'UPI Transfer (Demo)' : 'Bank Transfer (Demo)'),
      accountHolder,
      accountMasked: masked,
      ifsc: ifsc || '',
      upiId: upiId || '',
      status: 'Pending Admin Review',
    };

    publishVerificationWithdrawalToAdminQueue(newWdr, state.officerProfile);

    setState((prev) => ({
      ...prev,
      withdrawals: [newWdr, ...prev.withdrawals],
      transactions: [
        {
          id: `VTXN-${Date.now()}`,
          date: today,
          type: 'Withdrawal',
          coupleNames: 'Payout Request',
          caseId: wId,
          description: `Withdrawal request (${newWdr.method})`,
          amount: numAmount,
          status: 'Pending',
        },
        ...prev.transactions,
      ],
    }));

    return { ok: true, id: wId };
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

  const updateOfficerProfile = (updated) => {
    setState((prev) => ({
      ...prev,
      officerProfile: { ...prev.officerProfile, ...updated },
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
    }));
  };

  const resetVerificationDemoData = () => {
    const fresh = buildInitialVerificationState();
    setState(fresh);
    try {
      window.localStorage.setItem(VERIFICATION_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const value = {
    officerProfile: state.officerProfile,
    cases: state.cases,
    guardianReports,
    investigations: state.investigations,
    transactions: state.transactions,
    withdrawals: state.withdrawals,
    notifications: state.notifications,
    settings: state.settings,
    commissionRule: state.commissionRule,
    walletSummary,
    stats,
    unreadNotificationsCount,
    recentActivities: state.recentActivities,
    globalSearchQuery,
    setGlobalSearchQuery,
    loading: false,
    error: '',
    refreshVerificationData: syncFromShared,
    claimCase,
    addCaseOfficerNote,
    makeVerificationDecision,
    createInvestigation,
    addInvestigationNote,
    updateInvestigationStatus,
    requestWithdrawal,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    updateOfficerProfile,
    updateSettings,
    resetVerificationDemoData,
  };

  return (
    <VerificationContext.Provider value={value}>{children}</VerificationContext.Provider>
  );
}

export function useVerification() {
  const ctx = useContext(VerificationContext);
  if (!ctx) {
    throw new Error('useVerification must be used inside VerificationProvider');
  }
  return ctx;
}
