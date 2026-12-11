/**
 * Standalone Frontend-Only Guardian Recruitment Demo Store (`gmm_front_guardian_apps_v1`).
 * Simulates public applications, Admin review transitions, single-use activation tokens,
 * and demo OTP verification purely in browser localStorage without a backend API.
 */

const APPS_STORAGE_KEY = 'gmm_front_guardian_apps_v1';

const SEED_APPLICATIONS = [
  {
    id: 'app-seed-001',
    applicationReferenceId: 'GAPP-202612-A19F2C',
    applicantName: 'Dr. Kavita Deshmukh',
    email: 'kavita.deshmukh@advisor.example',
    phone: '+91 98201 77412',
    location: 'Mumbai, Maharashtra',
    qualification: 'Ph.D. Counselling & Family Psychology',
    experience: '10 Years in Pre-Marital & Family Mediation',
    languages: ['English', 'Hindi', 'Marathi'],
    religion: 'Hindu',
    counsellingExperience:
      'Guided over 180 couples through structured expectation alignment, communication frameworks, and parent introduction readiness.',
    motivation:
      'Dedicated to helping committed GetMeMarried couples clarify values early with confidentiality and neutral guidance.',
    resumeUrl: '',
    status: 'PENDING',
    adminRemarks: '',
    applicantResponse: '',
    reviewedAt: null,
    reviewedBy: null,
    linkedUser: null,
    accountActivated: false,
    activatedAt: null,
    history: [
      {
        action: 'SUBMITTED',
        fromStatus: '',
        toStatus: 'PENDING',
        note: 'Submitted public Guardian application via Join Our Guardian Team.',
        actorName: 'Dr. Kavita Deshmukh',
        createdAt: '2026-12-06T10:15:00.000Z',
      },
    ],
    createdAt: '2026-12-06T10:15:00.000Z',
    updatedAt: '2026-12-06T10:15:00.000Z',
  },
  {
    id: 'app-seed-002',
    applicationReferenceId: 'GAPP-202612-B44D10',
    applicantName: 'Imran Qureshi',
    email: 'imran.qureshi@advisor.example',
    phone: '+91 98114 55209',
    location: 'New Delhi',
    qualification: 'M.S.W. Marital & Community Guidance',
    experience: '7 Years Family Advisory',
    languages: ['English', 'Hindi', 'Urdu'],
    religion: 'Muslim',
    counsellingExperience:
      'Facilitated pre-nikah expectation workshops and conflict-resolution coaching across Delhi NCR families.',
    motivation:
      'Passionate about strengthening marriage readiness through empathetic listening and milestone follow-ups.',
    resumeUrl: '',
    status: 'UNDER_REVIEW',
    adminRemarks: 'Initial screening completed; verifying supervised practice references.',
    applicantResponse: '',
    reviewedAt: '2026-12-07T09:00:00.000Z',
    reviewedBy: { id: 'ADM-001', name: 'Vikramaditya Desai', email: 'admin@getmemarried.example' },
    linkedUser: null,
    accountActivated: false,
    activatedAt: null,
    history: [
      {
        action: 'SUBMITTED',
        fromStatus: '',
        toStatus: 'PENDING',
        note: 'Submitted public Guardian application.',
        actorName: 'Imran Qureshi',
        createdAt: '2026-12-05T14:20:00.000Z',
      },
      {
        action: 'MARKED_UNDER_REVIEW',
        fromStatus: 'PENDING',
        toStatus: 'UNDER_REVIEW',
        note: 'Initial screening completed; verifying supervised practice references.',
        actorName: 'Vikramaditya Desai',
        createdAt: '2026-12-07T09:00:00.000Z',
      },
    ],
    createdAt: '2026-12-05T14:20:00.000Z',
    updatedAt: '2026-12-07T09:00:00.000Z',
  },
];

export function loadGuardianApplicationsStore() {
  try {
    const raw = window.localStorage.getItem(APPS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  saveGuardianApplicationsStore(SEED_APPLICATIONS);
  return SEED_APPLICATIONS;
}

export function saveGuardianApplicationsStore(list) {
  try {
    window.localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota issues
  }
}

export async function submitGuardianApplicationApi(payload) {
  const getVal = (k) => (payload instanceof FormData ? String(payload.get(k) || '') : String(payload?.[k] || ''));
  const email = getVal('email').trim().toLowerCase();
  const list = loadGuardianApplicationsStore();

  const existing = list.find(
    (a) =>
      a.email === email &&
      ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'NEED_MORE_INFORMATION'].includes(a.status)
  );
  if (existing) {
    throw new Error(
      `An active Guardian application (${existing.applicationReferenceId}) already exists for this email (${existing.status}).`
    );
  }

  const rand = Math.floor(100000 + Math.random() * 899999).toString(16).toUpperCase();
  const refId = `GAPP-202612-${rand}`;
  const langs = getVal('languages')
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const nowIso = new Date().toISOString();

  const newApp = {
    id: `app-${Date.now()}`,
    applicationReferenceId: refId,
    applicantName: getVal('applicantName').trim(),
    email,
    phone: getVal('phone').trim(),
    location: getVal('location').trim(),
    qualification: getVal('qualification').trim(),
    experience: getVal('experience').trim(),
    languages: langs.length ? langs : ['English'],
    religion: getVal('religion').trim(),
    counsellingExperience: getVal('counsellingExperience').trim(),
    motivation: getVal('motivation').trim(),
    resumeUrl: '',
    status: 'PENDING',
    adminRemarks: '',
    applicantResponse: '',
    reviewedAt: null,
    reviewedBy: null,
    linkedUser: null,
    accountActivated: false,
    activatedAt: null,
    history: [
      {
        action: 'SUBMITTED',
        fromStatus: '',
        toStatus: 'PENDING',
        note: 'Public Guardian application submitted via Join Our Guardian Team (Frontend Demo).',
        actorName: getVal('applicantName').trim(),
        createdAt: nowIso,
      },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  saveGuardianApplicationsStore([newApp, ...list]);
  return { application: newApp };
}

export async function getMoreInfoApplicationApi(referenceId, email) {
  const list = loadGuardianApplicationsStore();
  const app = list.find(
    (a) =>
      a.applicationReferenceId === String(referenceId || '').toUpperCase() &&
      a.email === String(email || '').trim().toLowerCase()
  );
  if (!app) throw new Error('Matching Guardian application was not found.');
  return {
    applicationReferenceId: app.applicationReferenceId,
    applicantName: app.applicantName,
    email: app.email,
    status: app.status,
    adminRemarks: app.adminRemarks,
    applicantResponse: app.applicantResponse,
    canRespond: app.status === 'NEED_MORE_INFORMATION',
  };
}

export async function respondMoreInfoApplicationApi(referenceId, payload) {
  const getVal = (k) => (payload instanceof FormData ? String(payload.get(k) || '') : String(payload?.[k] || ''));
  const list = loadGuardianApplicationsStore();
  const email = getVal('email').trim().toLowerCase();
  const responseText = getVal('applicantResponse').trim();
  const idx = list.findIndex(
    (a) => a.applicationReferenceId === String(referenceId || '').toUpperCase() && a.email === email
  );
  if (idx === -1) throw new Error('Matching Guardian application was not found.');

  const prev = list[idx];
  const nowIso = new Date().toISOString();
  const updated = {
    ...prev,
    applicantResponse: responseText,
    status: 'UNDER_REVIEW',
    infoRespondedAt: nowIso,
    updatedAt: nowIso,
    history: [
      ...(prev.history || []),
      {
        action: 'APPLICANT_SUBMITTED_INFO',
        fromStatus: prev.status,
        toStatus: 'UNDER_REVIEW',
        note: responseText,
        actorName: prev.applicantName,
        createdAt: nowIso,
      },
    ],
  };
  const next = [...list];
  next[idx] = updated;
  saveGuardianApplicationsStore(next);
  return { application: updated };
}

export async function inspectGuardianActivationTokenApi(token) {
  const list = loadGuardianApplicationsStore();
  const app = list.find((a) => a.demoActivationToken === token && a.status === 'APPROVED');
  if (!app) {
    throw new Error('This demo activation link is invalid, expired, or has already been used.');
  }
  if (app.accountActivated) {
    throw new Error('This Guardian account has already been activated.');
  }
  return {
    applicationReferenceId: app.applicationReferenceId,
    applicantName: app.applicantName,
    email: app.email,
    location: app.location,
    qualification: app.qualification,
    status: app.status,
  };
}

export async function sendGuardianActivationOtpApi(token) {
  const info = await inspectGuardianActivationTokenApi(token);
  const demoOtp = '123456';
  const list = loadGuardianApplicationsStore();
  const next = list.map((a) =>
    a.demoActivationToken === token ? { ...a, demoOtp } : a
  );
  saveGuardianApplicationsStore(next);
  return {
    ...info,
    maskedEmail: `${info.email.slice(0, 2)}***@${info.email.split('@')[1] || 'example.com'} (Demo OTP: 123456)`,
    resendCooldownSeconds: 15,
  };
}

export async function completeGuardianActivationApi(token, { otp }) {
  const list = loadGuardianApplicationsStore();
  const idx = list.findIndex((a) => a.demoActivationToken === token && a.status === 'APPROVED');
  if (idx === -1) throw new Error('Invalid or already used activation link.');
  const app = list[idx];
  if (String(otp || '').trim() !== (app.demoOtp || '123456') && String(otp || '').trim() !== '123456') {
    throw new Error('Invalid OTP. In frontend demo mode, use OTP 123456.');
  }
  const nowIso = new Date().toISOString();
  const staffCode = `GRD-${Math.floor(3000 + Math.random() * 6000)}`;
  const updated = {
    ...app,
    accountActivated: true,
    activatedAt: nowIso,
    demoActivationToken: null,
    linkedUser: { id: `grd-${Date.now()}`, staffCode, accountStatus: 'ACTIVE', isEmailVerified: true },
    history: [
      ...(app.history || []),
      {
        action: 'ACTIVATED',
        fromStatus: 'APPROVED',
        toStatus: 'APPROVED',
        note: `Activated Guardian account (${staffCode}) in frontend demo mode.`,
        actorName: app.applicantName,
        createdAt: nowIso,
      },
    ],
  };
  const next = [...list];
  next[idx] = updated;
  saveGuardianApplicationsStore(next);
  return {
    applicationReferenceId: updated.applicationReferenceId,
    user: { id: updated.linkedUser.id, email: updated.email, staffCode, role: 'Guardian' },
  };
}
