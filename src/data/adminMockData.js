/**
 * Centralized Demonstration Seed Data for Phase 5 — GetMeMarried Super Admin Control Centre.
 *
 * Designed to unify live state from:
 *   - Dater Panel (`gmm_dater_demo_v1`)
 *   - Guardian Panel (`gmm_guardian_demo_v1`)
 *   - Verification Team Panel (`gmm_verification_demo_v1`)
 *   - Shared Workflow (`gmm_shared_workflow_v1`)
 *
 * Clear Demo Distinction: All revenue figures, user accounts, and payouts are local
 * frontend demonstration state without real payment processing or MongoDB storage.
 */

import {
  INITIAL_USER_PROFILE,
  SAMPLE_CANDIDATES,
  INITIAL_MATCHES,
} from './daterMockData';
import { INITIAL_GUARDIAN_PROFILE } from './guardianMockData';
import { INITIAL_VERIFICATION_OFFICER } from './verificationMockData';

export const INITIAL_ADMIN_PROFILE = {
  id: 'ADM-001',
  fullName: 'Vikramaditya Desai',
  email: 'admin@getmemarried.example',
  phone: '+91 98200 10001 (Demo Governance Desk)',
  role: 'Super Admin',
  department: 'Platform Governance, Finance & Safeguarding',
  location: 'Mumbai HQ, India',
  joiningDate: '2025-01-10',
  photo: '/assets/images/profiles/aarav.jpg',
};

export const INITIAL_ADMIN_USERS = [
  {
    id: INITIAL_USER_PROFILE.id,
    fullName: `${INITIAL_USER_PROFILE.firstName} ${INITIAL_USER_PROFILE.lastName}`,
    firstName: INITIAL_USER_PROFILE.firstName,
    lastName: INITIAL_USER_PROFILE.lastName,
    email: INITIAL_USER_PROFILE.email,
    phone: INITIAL_USER_PROFILE.phone,
    role: 'Dater',
    gender: INITIAL_USER_PROFILE.gender,
    location: `${INITIAL_USER_PROFILE.city}, ${INITIAL_USER_PROFILE.state}`,
    religion: INITIAL_USER_PROFILE.religion,
    occupation: INITIAL_USER_PROFILE.occupation,
    education: INITIAL_USER_PROFILE.education,
    marriageIntention: INITIAL_USER_PROFILE.marriageIntention,
    photo: '/assets/images/profiles/aarav.jpg',
    registrationDate: '2026-10-18',
    status: 'Active',
    profileCompletion: 94,
    notes: [],
  },
  ...SAMPLE_CANDIDATES.map((cand, idx) => ({
    id: cand.id,
    fullName: cand.name,
    firstName: cand.name.split(' ')[0],
    lastName: cand.name.split(' ').slice(1).join(' '),
    email: `${cand.name.toLowerCase().replace(/\s+/g, '.')}@demo.getmemarried.example`,
    phone: `+91 98210 55${String(10 + idx).padStart(2, '0')} (Demo)`,
    role: 'Dater',
    gender: 'Woman',
    age: cand.age,
    location: `${cand.city}, ${cand.state}`,
    religion: cand.religion,
    occupation: cand.occupation,
    education: cand.education,
    marriageIntention: cand.marriageIntention,
    photo: cand.photo,
    registrationDate: `2026-10-${String(19 + idx).padStart(2, '0')}`,
    status: 'Active',
    profileCompletion: 92,
    notes: [],
  })),
  {
    id: INITIAL_GUARDIAN_PROFILE.id,
    fullName: INITIAL_GUARDIAN_PROFILE.fullName,
    email: INITIAL_GUARDIAN_PROFILE.email,
    phone: INITIAL_GUARDIAN_PROFILE.phone,
    role: 'Guardian',
    location: INITIAL_GUARDIAN_PROFILE.location,
    religion: 'Hindu',
    experience: INITIAL_GUARDIAN_PROFILE.experience,
    photo: INITIAL_GUARDIAN_PROFILE.photo,
    registrationDate: '2025-05-14',
    status: 'Active',
    notes: [],
  },
  {
    id: 'GRD-2095',
    fullName: 'Dr. Kavita Iyer',
    email: 'kavita.iyer@guardian.getmemarried.example',
    phone: '+91 98450 22019 (Demo)',
    role: 'Guardian',
    location: 'Bengaluru, Karnataka, India',
    religion: 'Hindu',
    experience: '9 Years in Family Mediation & Premarital Counselling',
    photo: '/assets/images/profiles/meera.jpg',
    registrationDate: '2026-11-29',
    status: 'Pending Approval',
    notes: [],
  },
  {
    id: INITIAL_VERIFICATION_OFFICER.id,
    fullName: INITIAL_VERIFICATION_OFFICER.fullName,
    email: INITIAL_VERIFICATION_OFFICER.email,
    phone: INITIAL_VERIFICATION_OFFICER.phone,
    role: 'Verification Team',
    location: INITIAL_VERIFICATION_OFFICER.location,
    department: INITIAL_VERIFICATION_OFFICER.department,
    photo: INITIAL_VERIFICATION_OFFICER.photo,
    registrationDate: INITIAL_VERIFICATION_OFFICER.joiningDate,
    status: 'Active',
    notes: [],
  },
  {
    id: 'VER-118',
    fullName: 'Raghav Menon',
    email: 'raghav.verify@getmemarried.example',
    phone: '+91 98401 77420 (Demo)',
    role: 'Verification Team',
    location: 'Chennai, Tamil Nadu',
    department: 'Identity & Document Compliance',
    photo: '/assets/images/story-couple-2.jpg',
    registrationDate: '2026-11-30',
    status: 'Pending Approval',
    notes: [],
  },
];

export const INITIAL_PLATFORM_MATCHES = INITIAL_MATCHES.map((m, idx) => {
  const cand = SAMPLE_CANDIDATES.find((c) => c.id === m.candidateId);
  return {
    id: `MTH-${1001 + idx}`,
    daterA: `${INITIAL_USER_PROFILE.firstName} ${INITIAL_USER_PROFILE.lastName}`,
    daterAId: INITIAL_USER_PROFILE.id,
    daterB: cand?.name || m.candidateId,
    daterBId: m.candidateId,
    matchDate: m.matchedDate,
    status: m.stage || 'Connected',
  };
});

export const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-401',
    reporter: 'Diya Patel',
    reporterId: 'cand-diya',
    reportedUser: 'Unverified Guest Profile #772',
    reportedUserId: 'ext-772',
    category: 'Misrepresentation',
    description:
      'Reported inconsistent employment history and refusal to verify academic background during initial family call.',
    submittedDate: '2026-11-27',
    priority: 'High',
    status: 'Under Investigation',
    notes: [
      {
        id: 'CN-1',
        author: 'ADM-001 (Vikramaditya Desai)',
        date: '2026-11-28',
        text: 'Placed account under compliance watch and requested documentary proof.',
      },
    ],
    resolutionReason: '',
  },
  {
    id: 'CMP-402',
    reporter: 'Aarav Mehta',
    reporterId: INITIAL_USER_PROFILE.id,
    reportedUser: 'Demo Inquiry #319',
    reportedUserId: 'ext-319',
    category: 'Inappropriate Content',
    description: 'Unsolicited external commercial link shared inside intro message.',
    submittedDate: '2026-11-21',
    priority: 'Medium',
    status: 'Resolved',
    notes: [
      {
        id: 'CN-2',
        author: 'ADM-001 (Vikramaditya Desai)',
        date: '2026-11-22',
        text: 'Message removed and sender issued final warning under platform code of conduct.',
      },
    ],
    resolutionReason: 'Content removed and formal warning recorded.',
  },
];

export const REPORT_CATEGORIES = [
  'Fake Identity',
  'Scam',
  'Harassment',
  'Abuse',
  'Inappropriate Content',
  'Misrepresentation',
  'Suspicious Activity',
  'Other',
];

export const INITIAL_DEMO_REVENUE_ENTRIES = [
  {
    id: 'REV-501',
    user: 'Aarav Mehta',
    type: 'Revenue',
    description: 'GetMeMarried Intentional Membership Fee (Demo)',
    amount: 14999,
    date: '2026-10-18',
    status: 'Completed',
  },
  {
    id: 'REV-502',
    user: 'Siddharth Verma',
    type: 'Revenue',
    description: 'GetMe Engage Guided Journey Fee (Demo)',
    amount: 24999,
    date: '2026-11-10',
    status: 'Completed',
  },
  {
    id: 'REV-503',
    user: 'Vikram Rao',
    type: 'Revenue',
    description: 'GetMe Engage Guided Journey Fee (Demo)',
    amount: 24999,
    date: '2026-11-18',
    status: 'Completed',
  },
  {
    id: 'REV-504',
    user: 'Kabir Joshi',
    type: 'Revenue',
    description: 'GetMe Engage Guided Journey Fee (Demo)',
    amount: 24999,
    date: '2026-12-02',
    status: 'Completed',
  },
];

export const INITIAL_ADMIN_AUDIT_LOGS = [
  {
    id: 'AUD-000001',
    action: 'Admin Approved Guardian',
    adminId: 'ADM-001',
    target: 'Rahul Sharma (GRD-2048)',
    date: '2025-05-14',
    time: '11:20:00',
    previousStatus: 'Pending Approval',
    newStatus: 'Active',
    reason: 'Verified clinical counselling credentials and family mediation references.',
    referenceId: 'GRD-2048',
  },
  {
    id: 'AUD-000002',
    action: 'Admin Approved Verification Officer',
    adminId: 'ADM-001',
    target: 'Priya Kulkarni (VER-104)',
    date: '2025-06-15',
    time: '14:05:00',
    previousStatus: 'Pending Approval',
    newStatus: 'Active',
    reason: 'Completed Trust & Safety KYC compliance onboarding.',
    referenceId: 'VER-104',
  },
  {
    id: 'AUD-000003',
    action: 'Withdrawal Marked Paid',
    adminId: 'ADM-001',
    target: 'Rahul Sharma (WDR-301)',
    date: '2026-11-15',
    time: '16:40:00',
    previousStatus: 'Approved',
    newStatus: 'Paid',
    reason: 'Settled demonstration batch payout reference.',
    referenceId: 'WDR-301',
  },
];

export const INITIAL_ADMIN_NOTIFICATIONS = [
  {
    id: 'ANF-101',
    category: 'New Guardian Application',
    title: 'Guardian Application Pending: Dr. Kavita Iyer (GRD-2095)',
    message: 'New Guardian registration from Bengaluru awaiting Super Admin approval.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'ANF-102',
    category: 'New Verification Team Application',
    title: 'Verification Officer Pending: Raghav Menon (VER-118)',
    message: 'New compliance officer onboarding awaits Super Admin activation.',
    time: '3 hours ago',
    read: false,
  },
  {
    id: 'ANF-103',
    category: 'New Complaint',
    title: 'Safety Report CMP-401 Under Investigation',
    message: 'Diya Patel reported misrepresentation on Unverified Guest Profile #772.',
    time: 'Nov 27',
    read: true,
  },
  {
    id: 'ANF-104',
    category: 'Financial Alert',
    title: 'Withdrawal WDR-302 Awaiting Final Payout Mark',
    message: 'Approved Guardian payout ₹5,000 ready for Processing / Paid transition.',
    time: 'Nov 28',
    read: true,
  },
];

export const INITIAL_ADMIN_SETTINGS = {
  platform: {
    platformName: 'GetMeMarried',
    supportEmail: 'concierge@getmemarried.example',
    minimumRegistrationAge: 18,
    requireGuardianForEngage: true,
    maintenanceMode: false,
    maintenanceMessage:
      'Scheduled governance maintenance window. Dater & Guardian portals remain accessible in demo preview.',
  },
  notifications: {
    newRegistrations: true,
    pendingRoleApplications: true,
    safetyComplaints: true,
    verificationEscalations: true,
    withdrawalRequests: true,
  },
  security: {
    requireAuditReasonOnOverrides: true,
    enforceConfirmBeforeDelete: true,
    demoSessionTimeoutMinutes: 60,
  },
};
