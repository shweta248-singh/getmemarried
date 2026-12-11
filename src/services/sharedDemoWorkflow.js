/**
 * Centralized Frontend Demonstration Workflow Store (`gmm_shared_workflow_v1`)
 *
 * Bridges state transitions in-browser across:
 *   Dater (GetMe Engage) -> Guardian (Assignments & Reports) -> Verification Team (Cases & Decisions) -> Super Admin (Wallet Payouts)
 *
 * IMPORTANT: Strictly a local frontend demonstration state layer persisted in localStorage.
 * No real backend API, authentication server, payment gateway, or MongoDB database is connected.
 */

export const SHARED_WORKFLOW_STORAGE_KEY = 'gmm_shared_workflow_v1';
export const SHARED_WORKFLOW_EVENT = 'gmm:shared-workflow-updated';

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function generateNextVerificationCaseId(existingCases = []) {
  let maxNum = 0;
  existingCases.forEach((item) => {
    const id = item?.vrfCaseId || item?.id || '';
    const match = /^GMM-VRF-(\d+)$/.exec(String(id));
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  });
  return `GMM-VRF-${String(maxNum + 1).padStart(6, '0')}`;
}

export function createInitialSharedWorkflowState() {
  return {
    meta: {
      isDemo: true,
      version: 2,
      lastUpdatedAt: new Date().toISOString(),
    },
    engagements: [
      {
        coupleId: 'CPL-501',
        assignmentId: 'ASN-9041',
        caseId: 'CASE-305',
        coupleNames: 'Aarav Mehta & Meera Nair',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        engagementDate: '2026-11-29',
        matchDate: '2026-11-12',
        assignedDate: '2026-12-01',
        engagementStatus: 'Guardian Assigned',
        caseStatus: 'Pending Acceptance',
        verificationStatus: 'Awaiting Guardian Report',
        updatedAt: '2026-12-01',
      },
      {
        coupleId: 'CPL-502',
        assignmentId: 'ASN-9042',
        caseId: 'CASE-306',
        coupleNames: 'Rohan Malhotra & Diya Patel',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        engagementDate: '2026-11-26',
        matchDate: '2026-11-08',
        assignedDate: '2026-11-30',
        engagementStatus: 'Guardian Assigned',
        caseStatus: 'Pending Acceptance',
        verificationStatus: 'Awaiting Guardian Report',
        updatedAt: '2026-11-30',
      },
      {
        coupleId: 'CPL-503',
        assignmentId: 'ASN-9043',
        caseId: 'CASE-301',
        coupleNames: 'Vikram Rao & Ananya Deshmukh',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        engagementDate: '2026-11-18',
        matchDate: '2026-11-01',
        assignedDate: '2026-11-20',
        engagementStatus: 'Active Counselling',
        caseStatus: 'Counselling In Progress',
        verificationStatus: 'Awaiting Guardian Report',
        updatedAt: '2026-11-29',
      },
      {
        coupleId: 'CPL-504',
        assignmentId: 'ASN-9044',
        caseId: 'CASE-302',
        vrfCaseId: 'GMM-VRF-000003',
        coupleNames: 'Siddharth Verma & Kavya Kapoor',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        engagementDate: '2026-11-10',
        matchDate: '2026-10-24',
        assignedDate: '2026-11-12',
        engagementStatus: 'Under Verification',
        caseStatus: 'Under Verification',
        verificationStatus: 'Pending Review',
        latestReportId: 'RPT-701',
        updatedAt: '2026-11-30',
      },
      {
        coupleId: 'CPL-505',
        assignmentId: 'ASN-9045',
        caseId: 'CASE-307',
        coupleNames: 'Kabir Joshi & Tara Chatterjee',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        engagementDate: '2026-11-28',
        matchDate: '2026-11-14',
        assignedDate: '2026-12-02',
        engagementStatus: 'Guardian Assigned',
        caseStatus: 'New Assignment',
        verificationStatus: 'Awaiting Guardian Report',
        updatedAt: '2026-12-02',
      },
    ],
    verificationQueue: [
      {
        vrfCaseId: 'GMM-VRF-000003',
        reportId: 'RPT-701',
        coupleId: 'CPL-504',
        assignmentId: 'ASN-9044',
        caseId: 'CASE-302',
        coupleNames: 'Siddharth Verma & Kavya Kapoor',
        location: 'New Delhi & Mumbai, India',
        engagementDate: '2026-11-10',
        matchDate: '2026-10-24',
        assignedDate: '2026-11-12',
        partnerA: {
          name: 'Siddharth Verma',
          age: 31,
          city: 'New Delhi',
          religion: 'Hindu',
          occupation: 'Management Consultant',
          photo: '/assets/images/story-couple-1.jpg',
          accountStatus: 'Active • Email Verified',
        },
        partnerB: {
          name: 'Kavya Kapoor',
          age: 28,
          city: 'Mumbai',
          religion: 'Hindu',
          occupation: 'Pediatric Physician',
          photo: '/assets/images/profiles/kavya.jpg',
          accountStatus: 'Active • Email Verified',
        },
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        guardianEmail: 'rahul.sharma@guardian.getmemarried.example',
        guardianPhone: '+91 98201 44012 (Demo Line)',
        contacted: 'Yes',
        contactDate: '2026-11-30',
        contactMethod: 'Video Call',
        relationshipConfirmed: 'Yes',
        marriageIntentionConfirmed: 'Yes',
        progressingPositively: 'Yes',
        counsellingRequired: 'No',
        concernsPresent: 'No',
        recommendation: 'Continue',
        observations:
          'Both partners demonstrated clear emotional maturity, shared financial transparency, and mutual family respect.',
        counsellingDetails:
          'Completed two structured readiness conversations covering career balance and parent expectations.',
        concernsRisks: 'None identified at this stage.',
        recommendationsText: 'Approve progression to Verification Team review.',
        additionalNotes: 'Recommended timeline for formal family Roka: Q1 2027.',
        submittedDate: '2026-11-30',
        priority: 'Normal',
        status: 'Pending Review',
        verificationDecision: 'Pending Review',
        eligibleCommissionAmount: 12000,
        commissionCredited: false,
        reviewerNotes: 'Guardian report RPT-701 queued for Verification Team clearance.',
      },
    ],
    escalationsQueue: [
      {
        escalationId: 'ESC-401',
        coupleId: 'CPL-503',
        coupleNames: 'Vikram Rao & Ananya Deshmukh',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        category: 'Timeline & Relocation Mismatch',
        priority: 'Medium',
        description:
          'Partners need structured mediation regarding city relocation timeline during final residency year before verification.',
        supportingNotes: 'Both remain respectful and committed; advisory guidance session scheduled.',
        submittedDate: '2026-11-28',
        status: 'Under Review',
        verificationStatus: 'Verification Team Notified (Demo)',
      },
    ],
    guardianNotifications: [],
    verificationNotificationsQueue: [],
    adminNotificationsQueue: [],
    registeredUsers: [],
    accountStatuses: {},
    complaintsQueue: [],
    adminVerificationOverrides: [],
    commissionRules: [
      {
        id: 'RULE-01',
        name: 'Guardian Case Completion Fee',
        role: 'Guardian',
        applicableActivity: 'Verification Approved • Case Completion',
        commissionType: 'Fixed INR',
        amountOrRate: 12000,
        effectiveStatus: 'Active',
        effectiveDate: '2026-08-01',
        updatedBy: 'ADM-001',
      },
      {
        id: 'RULE-02',
        name: 'Guardian Milestone Report Bonus',
        role: 'Guardian',
        applicableActivity: 'Progress Report Reviewed',
        commissionType: 'Fixed INR',
        amountOrRate: 6000,
        effectiveStatus: 'Active',
        effectiveDate: '2026-08-01',
        updatedBy: 'ADM-001',
      },
      {
        id: 'RULE-03',
        name: 'Verification Case Approval Fee',
        role: 'Verification Team',
        applicableActivity: 'Verification Case Approved',
        commissionType: 'Fixed INR',
        amountOrRate: 2500,
        effectiveStatus: 'Active',
        effectiveDate: '2026-08-01',
        updatedBy: 'ADM-001',
      },
    ],
    walletCommissionCredits: [],
    adminWithdrawalsQueue: [
      {
        id: 'WDR-301',
        requesterRole: 'Guardian',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        amount: 10000,
        accountHolder: 'Rahul Sharma',
        bankName: 'HDFC Bank (Demo)',
        accountMasked: '•••• 4821',
        ifsc: 'HDFC0001204',
        requestDate: '2026-11-14',
        status: 'Paid',
        adminNotes: 'Settled in demonstration batch.',
      },
      {
        id: 'WDR-302',
        requesterRole: 'Guardian',
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        amount: 5000,
        accountHolder: 'Rahul Sharma',
        bankName: 'HDFC Bank (Demo)',
        accountMasked: '•••• 4821',
        ifsc: 'HDFC0001204',
        requestDate: '2026-11-28',
        status: 'Approved',
        adminNotes: 'Approved by Admin queue (Demo).',
      },
    ],
  };
}

export function loadSharedWorkflowState() {
  const defaults = createInitialSharedWorkflowState();
  if (typeof window === 'undefined' || !window.localStorage) return defaults;

  try {
    const raw = window.localStorage.getItem(SHARED_WORKFLOW_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      meta: { ...defaults.meta, ...(parsed.meta || {}) },
      verificationQueue: Array.isArray(parsed.verificationQueue)
        ? parsed.verificationQueue
        : defaults.verificationQueue,
      escalationsQueue: Array.isArray(parsed.escalationsQueue)
        ? parsed.escalationsQueue
        : defaults.escalationsQueue,
      guardianNotifications: Array.isArray(parsed.guardianNotifications)
        ? parsed.guardianNotifications
        : defaults.guardianNotifications,
      verificationNotificationsQueue: Array.isArray(parsed.verificationNotificationsQueue)
        ? parsed.verificationNotificationsQueue
        : defaults.verificationNotificationsQueue,
    };
  } catch {
    return defaults;
  }
}

export function saveSharedWorkflowState(nextState) {
  const updated = {
    ...nextState,
    meta: {
      ...(nextState.meta || { isDemo: true, version: 2 }),
      lastUpdatedAt: new Date().toISOString(),
    },
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(SHARED_WORKFLOW_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent(SHARED_WORKFLOW_EVENT, { detail: updated }));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }
  return updated;
}

function updateSharedWorkflow(updater) {
  const current = loadSharedWorkflowState();
  const next = updater(current);
  return saveSharedWorkflowState(next);
}

/**
 * Called when a Dater accepts GetMe Engage: logs engagement & Guardian assignment in shared workflow.
 */
export function syncDaterEngagementActivated({
  coupleId,
  assignmentId,
  coupleNames,
  partnerA,
  partnerB,
  guardianId = 'GRD-2048',
  guardianName = 'Rahul Sharma',
  engagementDate = getTodayIso(),
}) {
  return updateSharedWorkflow((state) => {
    const existingIdx = state.engagements.findIndex(
      (item) =>
        (coupleId && item.coupleId === coupleId) ||
        item.coupleNames.toLowerCase() === coupleNames.toLowerCase()
    );

    const record = {
      coupleId: coupleId || `CPL-${Math.floor(510 + Math.random() * 400)}`,
      assignmentId: assignmentId || `ASN-${Math.floor(9050 + Math.random() * 900)}`,
      caseId: `CASE-${Math.floor(310 + Math.random() * 600)}`,
      coupleNames,
      partnerA,
      partnerB,
      guardianId,
      guardianName,
      engagementDate,
      matchDate: partnerB?.matchedDate || engagementDate,
      assignedDate: getTodayIso(),
      engagementStatus: 'Active Engagement • Guardian Assigned',
      caseStatus: 'Assigned to Guardian',
      verificationStatus: 'Awaiting Guardian Report',
      updatedAt: getTodayIso(),
    };

    const nextEngagements =
      existingIdx >= 0
        ? state.engagements.map((item, idx) =>
            idx === existingIdx ? { ...item, ...record, caseId: item.caseId } : item
          )
        : [record, ...state.engagements];

    return {
      ...state,
      engagements: nextEngagements,
    };
  });
}

/**
 * Called when Guardian accepts or declines an assignment so Dater & Verification views reflect current status.
 */
export function syncGuardianAssignmentStatus({ assignmentId, coupleId, status, caseId, coupleNames }) {
  return updateSharedWorkflow((state) => {
    const exists = state.engagements.some(
      (e) => e.assignmentId === assignmentId || e.coupleId === coupleId
    );
    const nextCaseStatus = status === 'Accepted' ? 'Counselling In Progress' : `Assignment ${status}`;

    const nextEngagements = exists
      ? state.engagements.map((e) =>
          e.assignmentId === assignmentId || e.coupleId === coupleId
            ? {
                ...e,
                caseId: caseId || e.caseId,
                engagementStatus: status === 'Accepted' ? 'Guardian Active' : status,
                caseStatus: nextCaseStatus,
                updatedAt: getTodayIso(),
              }
            : e
        )
      : [
          {
            coupleId,
            assignmentId,
            caseId: caseId || 'CASE-NEW',
            coupleNames: coupleNames || coupleId,
            guardianId: 'GRD-2048',
            guardianName: 'Rahul Sharma',
            engagementStatus: status === 'Accepted' ? 'Guardian Active' : status,
            caseStatus: nextCaseStatus,
            verificationStatus: 'Awaiting Guardian Report',
            updatedAt: getTodayIso(),
          },
          ...state.engagements,
        ];

    return {
      ...state,
      engagements: nextEngagements,
    };
  });
}

/**
 * Called when Guardian submits a progress report:
 * preserves full original Guardian report, couple details, and Guardian metadata in the Verification queue.
 */
export function publishGuardianReportToSharedQueue(report, couple, guardianProfile) {
  return updateSharedWorkflow((state) => {
    const isFlagged =
      report.recommendation === 'Escalate' ||
      report.recommendation === 'Recommend Suspension / Investigation' ||
      report.concernsPresent === 'Yes';

    const existingForCouple = state.verificationQueue.find(
      (q) =>
        q.reportId === report.id ||
        (q.coupleId === report.coupleId && q.verificationDecision === 'More Information Required')
    );

    const vrfCaseId =
      existingForCouple?.vrfCaseId ||
      generateNextVerificationCaseId([
        ...state.verificationQueue,
        ...state.engagements,
        { vrfCaseId: 'GMM-VRF-000003' },
      ]);

    const isFollowUpResubmission = Boolean(
      existingForCouple && existingForCouple.verificationDecision === 'More Information Required'
    );

    const queueEntry = {
      vrfCaseId,
      reportId: report.id,
      coupleId: report.coupleId,
      assignmentId: report.assignmentId || couple?.assignmentId || 'ASN-DEMO',
      caseId: couple?.caseId || 'CASE-DEMO',
      coupleNames: report.coupleNames || couple?.coupleNames || report.coupleId,
      location: couple?.location || 'India',
      engagementDate: couple?.engagementDate || report.submittedDate || getTodayIso(),
      matchDate: couple?.matchDate || couple?.engagementDate || '2026-11-10',
      assignedDate: couple?.assignedDate || getTodayIso(),
      partnerA: couple?.partnerA
        ? {
            ...couple.partnerA,
            religion: couple.partnerA.religion || 'Hindu',
            accountStatus: couple.partnerA.accountStatus || 'Active • Verified Member',
          }
        : {
            name: (report.coupleNames || 'Partner A').split('&')[0]?.trim() || 'Partner A',
            age: 28,
            city: 'India',
            religion: 'Hindu',
            occupation: 'Member',
            photo: '/assets/images/profiles/aarav.jpg',
            accountStatus: 'Active • Verified Member',
          },
      partnerB: couple?.partnerB
        ? {
            ...couple.partnerB,
            religion: couple.partnerB.religion || 'Hindu',
            accountStatus: couple.partnerB.accountStatus || 'Active • Verified Member',
          }
        : {
            name: (report.coupleNames || 'Partner B').split('&')[1]?.trim() || 'Partner B',
            age: 26,
            city: 'India',
            religion: 'Hindu',
            occupation: 'Member',
            photo: '/assets/images/profiles/meera.jpg',
            accountStatus: 'Active • Verified Member',
          },
      guardianId: guardianProfile?.id || 'GRD-2048',
      guardianName: guardianProfile?.fullName || 'Rahul Sharma',
      guardianEmail: guardianProfile?.email || 'rahul.sharma@guardian.getmemarried.example',
      guardianPhone: guardianProfile?.phone || '+91 98201 44012 (Demo Line)',
      contacted: report.contacted || 'Yes',
      contactDate: report.contactDate || getTodayIso(),
      contactMethod: report.contactMethod || 'Video Call',
      relationshipConfirmed: report.relationshipConfirmed || 'Yes',
      marriageIntentionConfirmed: report.marriageIntentionConfirmed || 'Yes',
      progressingPositively: report.progressingPositively || 'Yes',
      counsellingRequired: report.counsellingRequired || 'No',
      concernsPresent: report.concernsPresent || 'No',
      recommendation: report.recommendation || 'Continue',
      observations: report.observations || '',
      counsellingDetails: report.counsellingDetails || '',
      concernsRisks: report.concernsRisks || '',
      recommendationsText: report.recommendationsText || '',
      additionalNotes: report.additionalNotes || '',
      submittedDate: report.submittedDate || getTodayIso(),
      priority: isFlagged ? 'High' : 'Normal',
      status: isFlagged ? 'Flagged' : 'Pending Review',
      verificationDecision: isFlagged ? 'Flagged' : 'Pending Review',
      isResubmission: isFollowUpResubmission,
      eligibleCommissionAmount: report.recommendation === 'Continue' ? 12000 : 0,
      commissionCredited: false,
      reviewerNotes: report.observations || '',
    };

    const nextCaseStatus = isFlagged ? 'Flagged for Verification Review' : 'Under Verification';

    const vrfNotif = {
      id: `VNF-SYNC-${Date.now()}-${Math.floor(Math.random() * 100)}`,
      category: isFollowUpResubmission ? 'More Information Received' : 'New Guardian Report',
      title: isFollowUpResubmission
        ? `Follow-Up Report ${report.id} Received (${vrfCaseId})`
        : `New Guardian Report ${report.id} (${queueEntry.coupleNames})`,
      message: isFollowUpResubmission
        ? `${queueEntry.guardianName} submitted updated information for ${queueEntry.coupleNames}.`
        : `${queueEntry.guardianName} submitted report ${report.id} for case ${vrfCaseId}.`,
      caseId: vrfCaseId,
      reportId: report.id,
      time: 'Just now',
      read: false,
    };

    return {
      ...state,
      verificationQueue: [
        queueEntry,
        ...state.verificationQueue.filter(
          (item) => item.reportId !== report.id && item.vrfCaseId !== existingForCouple?.vrfCaseId
        ),
      ],
      verificationNotificationsQueue: [
        vrfNotif,
        ...(state.verificationNotificationsQueue || []).slice(0, 25),
      ],
      engagements: state.engagements.map((e) =>
        e.coupleId === report.coupleId || e.assignmentId === report.assignmentId
          ? {
              ...e,
              vrfCaseId,
              caseStatus: nextCaseStatus,
              verificationStatus: queueEntry.verificationDecision,
              latestReportId: report.id,
              updatedAt: getTodayIso(),
            }
          : e
      ),
    };
  });
}

/**
 * Called when Guardian logs an escalation: pushes into Verification & Investigation queues.
 */
export function publishGuardianEscalationToSharedQueue(escalation) {
  return updateSharedWorkflow((state) => ({
    ...state,
    escalationsQueue: [
      {
        escalationId: escalation.id,
        coupleId: escalation.coupleId,
        coupleNames: escalation.coupleNames,
        guardianId: 'GRD-2048',
        guardianName: 'Rahul Sharma',
        category: escalation.category,
        priority: escalation.priority,
        description: escalation.description || '',
        supportingNotes: escalation.supportingNotes || '',
        submittedDate: escalation.submittedDate || getTodayIso(),
        status: escalation.status,
        verificationStatus: escalation.verificationStatus,
      },
      ...state.escalationsQueue.filter((item) => item.escalationId !== escalation.id),
    ],
    verificationNotificationsQueue: [
      {
        id: `VNF-ESC-${Date.now()}`,
        category: 'Case Flagged',
        title: `Guardian Escalation ${escalation.id} (${escalation.coupleNames})`,
        message: `${escalation.priority} priority concern raised: ${escalation.category}.`,
        time: 'Just now',
        read: false,
      },
      ...(state.verificationNotificationsQueue || []).slice(0, 25),
    ],
    engagements: state.engagements.map((e) =>
      e.coupleId === escalation.coupleId
        ? {
            ...e,
            verificationStatus: `Escalated (${escalation.priority})`,
            updatedAt: getTodayIso(),
          }
        : e
    ),
  }));
}

/**
 * Records a Verification Team officer decision:
 * - Supports: 'Approved' | 'Declined' | 'More Information Required' | 'Flagged'
 * - Updates Verification Queue + Couple/Engagement status
 * - Pushes a Guardian notification
 * - Credits eligible Guardian wallet commission ONLY on 'Approved' (deduplicated)
 */
export function recordVerificationDecision({
  vrfCaseId,
  reportId,
  coupleId,
  assignmentId,
  coupleNames,
  decision = 'Approved',
  reviewerNotes = 'Reviewed by Verification Team (Frontend Demo).',
  officerName = 'Priya Kulkarni',
  officerId = 'VER-104',
  commissionAmount = 12000,
}) {
  return updateSharedWorkflow((state) => {
    const targetReport = state.verificationQueue.find(
      (r) =>
        (vrfCaseId && r.vrfCaseId === vrfCaseId) ||
        (reportId && r.reportId === reportId) ||
        (coupleId && r.coupleId === coupleId)
    );

    const effectiveReportId = reportId || targetReport?.reportId;
    const effectiveCoupleId = coupleId || targetReport?.coupleId;
    const effectiveAssignmentId = assignmentId || targetReport?.assignmentId || 'ASN-DEMO';
    const effectiveCoupleNames = coupleNames || targetReport?.coupleNames || 'Assigned Couple';
    const effectiveVrfCaseId = vrfCaseId || targetReport?.vrfCaseId || 'GMM-VRF-CASE';

    const isApproved = decision === 'Approved';
    const isDeclined = decision === 'Declined';
    const isMoreInfo = decision === 'More Information Required';
    const isFlagged = decision === 'Flagged' || decision === 'Escalated';

    const nextCaseStatus = isApproved
      ? 'Approved • Verified'
      : isDeclined
        ? 'Verification Declined'
        : isMoreInfo
          ? 'More Information Required'
          : 'Flagged for Investigation';

    const nextReportStatus = isApproved
      ? 'Approved • Verified'
      : isDeclined
        ? 'Declined'
        : isMoreInfo
          ? 'More Information Required'
          : 'Flagged';

    const shouldCredit =
      isApproved &&
      !targetReport?.commissionCredited &&
      effectiveReportId &&
      !state.walletCommissionCredits.some((c) => c.reportId === effectiveReportId);

    const creditRecord = shouldCredit
      ? {
          id: `CMM-${Math.floor(500 + Math.random() * 490)}`,
          reportId: effectiveReportId,
          vrfCaseId: effectiveVrfCaseId,
          assignmentId: effectiveAssignmentId,
          coupleId: effectiveCoupleId,
          coupleNames: effectiveCoupleNames,
          guardianId: targetReport?.guardianId || 'GRD-2048',
          amount: Number(commissionAmount || targetReport?.eligibleCommissionAmount || 12000),
          date: getTodayIso(),
          status: 'Completed',
          syncedToGuardianWallet: false,
        }
      : null;

    const guardianNotifTitle = isApproved
      ? `Verification Approved: ${effectiveCoupleNames}`
      : isDeclined
        ? `Verification Declined: ${effectiveCoupleNames}`
        : isMoreInfo
          ? `More Information Required: ${effectiveCoupleNames}`
          : `Case Flagged by Verification: ${effectiveCoupleNames}`;

    const guardianNotifMessage = isApproved
      ? `Officer ${officerName} (${officerId}) approved ${effectiveVrfCaseId}. Note: ${reviewerNotes}`
      : isMoreInfo
        ? `Verification Officer requested additional Guardian input for ${effectiveVrfCaseId}: ${reviewerNotes}`
        : `${effectiveVrfCaseId} marked ${decision} by Verification Team. Reason: ${reviewerNotes}`;

    const newGuardianNotification = {
      id: `GNF-VRF-${Date.now()}-${Math.floor(Math.random() * 100)}`,
      category: 'Verification Updates',
      title: guardianNotifTitle,
      message: guardianNotifMessage,
      coupleId: effectiveCoupleId,
      reportId: effectiveReportId,
      vrfCaseId: effectiveVrfCaseId,
      decision,
      time: 'Just now',
      read: false,
      syncedToGuardianNotifications: false,
    };

    return {
      ...state,
      verificationQueue: state.verificationQueue.map((item) =>
        (vrfCaseId && item.vrfCaseId === vrfCaseId) ||
        (effectiveReportId && item.reportId === effectiveReportId)
          ? {
              ...item,
              status: nextReportStatus,
              verificationDecision: decision,
              commissionCredited: item.commissionCredited || Boolean(creditRecord),
              reviewerNotes,
              reviewedBy: `${officerName} (${officerId})`,
              reviewedDate: getTodayIso(),
            }
          : item
      ),
      engagements: state.engagements.map((e) =>
        e.coupleId === effectiveCoupleId || e.assignmentId === effectiveAssignmentId
          ? {
              ...e,
              vrfCaseId: effectiveVrfCaseId,
              caseStatus: nextCaseStatus,
              verificationStatus: decision,
              updatedAt: getTodayIso(),
            }
          : e
      ),
      guardianNotifications: [
        newGuardianNotification,
        ...(state.guardianNotifications || []).slice(0, 29),
      ],
      walletCommissionCredits: creditRecord
        ? [creditRecord, ...state.walletCommissionCredits]
        : state.walletCommissionCredits,
    };
  });
}

/**
 * Marks Guardian shared notifications / commission credits as ingested by GuardianContext.
 */
export function markCommissionCreditsSynced(creditIds) {
  if (!Array.isArray(creditIds) || creditIds.length === 0) return null;
  return updateSharedWorkflow((state) => ({
    ...state,
    walletCommissionCredits: state.walletCommissionCredits.map((c) =>
      creditIds.includes(c.id) ? { ...c, syncedToGuardianWallet: true } : c
    ),
  }));
}

export function markGuardianNotificationsSynced(notifIds) {
  if (!Array.isArray(notifIds) || notifIds.length === 0) return null;
  return updateSharedWorkflow((state) => ({
    ...state,
    guardianNotifications: (state.guardianNotifications || []).map((n) =>
      notifIds.includes(n.id) ? { ...n, syncedToGuardianNotifications: true } : n
    ),
  }));
}

export function markVerificationQueueNotifsSynced(notifIds) {
  if (!Array.isArray(notifIds) || notifIds.length === 0) return null;
  return updateSharedWorkflow((state) => ({
    ...state,
    verificationNotificationsQueue: (state.verificationNotificationsQueue || []).map((n) =>
      notifIds.includes(n.id) ? { ...n, syncedToVerificationPanel: true } : n
    ),
  }));
}

/**
 * Called when Guardian submits a withdrawal request: adds to Admin withdrawal payout queue.
 */
export function publishWithdrawalToAdminQueue(withdrawal, guardianProfile) {
  return updateSharedWorkflow((state) => ({
    ...state,
    adminWithdrawalsQueue: [
      {
        ...withdrawal,
        requesterRole: 'Guardian',
        guardianId: guardianProfile?.id || 'GRD-2048',
        guardianName: guardianProfile?.fullName || 'Rahul Sharma',
        adminNotes: 'Submitted by Guardian; visible in Admin payout queue (Demo).',
      },
      ...state.adminWithdrawalsQueue.filter((w) => w.id !== withdrawal.id),
    ],
    adminNotificationsQueue: [
      {
        id: `ANF-WDR-${Date.now()}`,
        category: 'New Withdrawal Request',
        title: `Guardian Withdrawal ${withdrawal.id}`,
        message: `${guardianProfile?.fullName || 'Rahul Sharma'} requested ₹${Number(withdrawal.amount).toLocaleString('en-IN')}.`,
        time: 'Just now',
        read: false,
      },
      ...(state.adminNotificationsQueue || []).slice(0, 30),
    ],
  }));
}

/**
 * Called when Verification Officer submits a withdrawal request:
 * adds to Admin withdrawal payout queue with status 'Pending Admin Review'.
 */
export function publishVerificationWithdrawalToAdminQueue(withdrawal, officerProfile) {
  return updateSharedWorkflow((state) => ({
    ...state,
    adminWithdrawalsQueue: [
      {
        ...withdrawal,
        requesterRole: 'Verification Team',
        officerId: officerProfile?.id || 'VER-104',
        officerName: officerProfile?.fullName || 'Priya Kulkarni',
        adminNotes: 'Submitted by Verification Team; awaiting Super Admin review.',
      },
      ...state.adminWithdrawalsQueue.filter((w) => w.id !== withdrawal.id),
    ],
    adminNotificationsQueue: [
      {
        id: `ANF-VWDR-${Date.now()}`,
        category: 'New Withdrawal Request',
        title: `Verification Officer Withdrawal ${withdrawal.id}`,
        message: `${officerProfile?.fullName || 'Priya Kulkarni'} requested ₹${Number(withdrawal.amount).toLocaleString('en-IN')}.`,
        time: 'Just now',
        read: false,
      },
      ...(state.adminNotificationsQueue || []).slice(0, 30),
    ],
  }));
}

/**
 * Syncs newly registered Dater accounts & onboarding details into the Admin registry.
 */
export function syncRegisteredUserToShared(user) {
  if (!user || !user.email) return null;
  return updateSharedWorkflow((state) => {
    const existing = (state.registeredUsers || []).filter(
      (u) => u.email.toLowerCase() !== user.email.toLowerCase()
    );
    return {
      ...state,
      registeredUsers: [
        {
          id: user.id || `USR-${Date.now().toString().slice(-5)}`,
          firstName: user.firstName,
          lastName: user.lastName,
          fullName: `${user.firstName} ${user.lastName}`.trim(),
          email: user.email,
          phone: user.phone || '—',
          gender: user.gender || '—',
          age: user.age || null,
          role: 'Dater',
          registrationDate: getTodayIso(),
          status: 'Active',
          onboardingProfile: user.onboardingProfile || null,
        },
        ...existing,
      ],
      adminNotificationsQueue: [
        {
          id: `ANF-REG-${Date.now()}`,
          category: 'New User Registration',
          title: `New Dater Registered: ${user.firstName} ${user.lastName}`,
          message: `${user.email} completed public registration as Dater.`,
          time: 'Just now',
          read: false,
        },
        ...(state.adminNotificationsQueue || []).slice(0, 30),
      ],
    };
  });
}

/**
 * Syncs Dater safety reports into Super Admin Reports & Complaints.
 */
export function publishComplaintToAdminQueue({
  reporterName,
  reporterId,
  reportedUserName,
  reportedUserId,
  category = 'Suspicious Activity',
  description,
  priority = 'High',
}) {
  const reportId = `CMP-${Math.floor(405 + Math.random() * 580)}`;
  return updateSharedWorkflow((state) => ({
    ...state,
    complaintsQueue: [
      {
        id: reportId,
        reporter: reporterName || 'Dater Member',
        reporterId: reporterId || 'dater-aarav-001',
        reportedUser: reportedUserName || 'Member',
        reportedUserId: reportedUserId || 'unknown',
        category,
        description: description || 'User safety report submitted from Dater Messages.',
        submittedDate: getTodayIso(),
        priority,
        status: 'Open',
        notes: [],
        resolutionReason: '',
      },
      ...(state.complaintsQueue || []),
    ],
    adminNotificationsQueue: [
      {
        id: `ANF-CMP-${Date.now()}`,
        category: 'New Complaint',
        title: `Safety Report ${reportId} Filed`,
        message: `${reporterName || 'Member'} reported ${reportedUserName || 'an account'} (${category}).`,
        time: 'Just now',
        read: false,
      },
      ...(state.adminNotificationsQueue || []).slice(0, 30),
    ],
  }));
}

export function updateAccountStatusInShared({ userId, status, reason, adminId = 'ADM-001' }) {
  return updateSharedWorkflow((state) => ({
    ...state,
    accountStatuses: {
      ...(state.accountStatuses || {}),
      [userId]: {
        status,
        reason: reason || '',
        updatedBy: adminId,
        updatedAt: getTodayIso(),
      },
    },
  }));
}

export function saveCommissionRulesToShared(rules) {
  return updateSharedWorkflow((state) => ({
    ...state,
    commissionRules: rules,
  }));
}

export function markAdminNotifsSyncedToAdmin(notifIds) {
  if (!Array.isArray(notifIds) || notifIds.length === 0) return null;
  return updateSharedWorkflow((state) => ({
    ...state,
    adminNotificationsQueue: (state.adminNotificationsQueue || []).map((n) =>
      notifIds.includes(n.id) ? { ...n, syncedToAdminPanel: true } : n
    ),
  }));
}

export function recordAdminVerificationOverride({
  vrfCaseId,
  reportId,
  coupleId,
  originalDecision,
  overrideDecision,
  reason,
  adminId = 'ADM-001',
}) {
  return updateSharedWorkflow((state) => ({
    ...state,
    adminVerificationOverrides: [
      {
        id: `OVR-${Date.now()}`,
        vrfCaseId,
        reportId,
        coupleId,
        originalDecision,
        overrideDecision,
        reason,
        adminId,
        date: getTodayIso(),
      },
      ...(state.adminVerificationOverrides || []),
    ],
    engagements: state.engagements.map((e) =>
      e.vrfCaseId === vrfCaseId || e.coupleId === coupleId
        ? {
            ...e,
            verificationStatus: `${overrideDecision} (Admin Override)`,
            caseStatus:
              overrideDecision === 'Approved'
                ? 'Approved • Verified'
                : overrideDecision === 'Declined'
                  ? 'Verification Declined'
                  : 'Escalated / Admin Override',
            updatedAt: getTodayIso(),
          }
        : e
    ),
  }));
}

/**
 * Allows Admin workflow (Phase 5 / tests) to approve, mark paid, or reject a withdrawal.
 */
export function recordAdminWithdrawalDecision({ withdrawalId, status, adminNotes }) {
  return updateSharedWorkflow((state) => ({
    ...state,
    adminWithdrawalsQueue: state.adminWithdrawalsQueue.map((w) =>
      w.id === withdrawalId
        ? {
            ...w,
            status,
            adminNotes: adminNotes || `Marked ${status} by Admin (Demo).`,
            updatedAt: getTodayIso(),
          }
        : w
    ),
  }));
}

export function resetSharedWorkflowState() {
  return saveSharedWorkflowState(createInitialSharedWorkflowState());
}
