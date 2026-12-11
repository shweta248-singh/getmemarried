import { calculateAgeFromDob } from '../utils/validation.js';
import { syncRegisteredUserToShared } from './sharedDemoWorkflow.js';

/**
 * Standalone Frontend Demonstration Auth Service (Landing + Dater Panel).
 * Stores registered Dater accounts and sessions purely in browser localStorage.
 */

export const USER_ROLES = {
  DATER: 'Dater',
  GUARDIAN: 'Guardian',
  VERIFICATION_TEAM: 'Verification Team',
  SUPER_ADMIN: 'Super Admin',
};

export const DEMO_ROLES = [
  USER_ROLES.DATER,
  USER_ROLES.GUARDIAN,
  USER_ROLES.VERIFICATION_TEAM,
  USER_ROLES.SUPER_ADMIN,
];

const REGISTERED_USERS_KEY = 'gmm_front_registered_users_v1';
const RESET_OTP_KEY = 'gmm_front_reset_otp_v1';

export const DEMO_ACCOUNTS = {
  [USER_ROLES.DATER]: {
    id: 'dater-aarav-001',
    firstName: 'Aarav',
    lastName: 'Mehta',
    email: 'aarav.mehta@example.com',
    password: 'Dater@123',
    role: USER_ROLES.DATER,
    journeyStage: 'Build Profile & Discover',
    dashboardRoute: '/dater/dashboard',
    description: 'Browse verified prospects, manage matches, and activate GetMe Engage.',
  },
  [USER_ROLES.GUARDIAN]: {
    id: 'GRD-2048',
    staffCode: 'GRD-2048',
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'rahul.sharma@guardian.getmemarried.example',
    password: 'Guardian@123',
    role: USER_ROLES.GUARDIAN,
    journeyStage: 'Counsellor & Couple Alignment',
    dashboardRoute: '/guardian/dashboard',
    description: 'Accept couple assignments, track counselling milestones, and submit reports.',
  },
  [USER_ROLES.VERIFICATION_TEAM]: {
    id: 'VER-104',
    staffCode: 'VER-104',
    firstName: 'Priya',
    lastName: 'Kulkarni',
    email: 'verify@getmemarried.example',
    password: 'Verify@123',
    role: USER_ROLES.VERIFICATION_TEAM,
    journeyStage: 'Trust & Background Auditing',
    dashboardRoute: '/verification/dashboard',
    description: 'Inspect verification cases, Guardian reports, investigations, and payouts.',
  },
  [USER_ROLES.SUPER_ADMIN]: {
    id: 'ADM-001',
    staffCode: 'ADM-001',
    firstName: 'Vikramaditya',
    lastName: 'Desai',
    email: 'admin@getmemarried.example',
    password: 'Admin@123',
    role: USER_ROLES.SUPER_ADMIN,
    journeyStage: 'Platform Governance & Control Centre',
    dashboardRoute: '/admin/dashboard',
    description: 'Oversee users, staff teams, Guardian applications, payouts, and audit logs.',
  },
};

function wait(ms = 280) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadRegisteredUsers() {
  try {
    const raw = window.localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  try {
    window.localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota constraints
  }
}

function toSafeSessionUser(record) {
  if (!record) return null;
  const { password: _ignored, ...safe } = record;
  return {
    ...safe,
    role: record.role || USER_ROLES.DATER,
    isDemo: true,
  };
}

export function getDefaultRouteForRole(role) {
  if (role === USER_ROLES.DATER) return '/dater/dashboard';
  if (role === USER_ROLES.GUARDIAN) return '/guardian/dashboard';
  if (role === USER_ROLES.VERIFICATION_TEAM) return '/verification/dashboard';
  if (role === USER_ROLES.SUPER_ADMIN) return '/admin/dashboard';
  return '/login';
}

export function isRoleAuthorized(user, allowedRoles = []) {
  if (!user || !user.role) return false;
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.includes(user.role);
}

/**
 * Registers a new Dater account in localStorage and returns the active session user.
 */
export async function mockRegister(values) {
  await wait(300);
  const normalizedEmail = String(values.email || '').trim().toLowerCase();
  const daterDemoEmail = DEMO_ACCOUNTS[USER_ROLES.DATER].email.toLowerCase();

  const users = loadRegisteredUsers();
  const duplicate =
    normalizedEmail === daterDemoEmail ||
    users.some((u) => String(u.email || '').toLowerCase() === normalizedEmail);

  if (duplicate) {
    const err = new Error('An account with this email address already exists. Please sign in instead.');
    err.errors = { email: 'Email is already registered.' };
    throw err;
  }

  const age = calculateAgeFromDob(values.dob);
  if (age === null || age < 18) {
    const err = new Error('You must be at least 18 years old to register.');
    err.errors = { dob: 'Minimum age requirement is 18 years.' };
    throw err;
  }

  const newUserRecord = {
    id: `USR-${Math.floor(10000 + Math.random() * 89999)}`,
    firstName: String(values.firstName || '').trim(),
    lastName: String(values.lastName || '').trim(),
    email: String(values.email || '').trim(),
    phone: String(values.phone || '').trim(),
    gender: values.gender || '',
    dob: values.dob || '',
    age,
    password: String(values.password || ''),
    role: USER_ROLES.DATER,
    onboardingCompleted: true,
    journeyStage: 'Active Dater Member',
    createdAt: new Date().toISOString(),
  };

  saveRegisteredUsers([...users, newUserRecord]);

  try {
    syncRegisteredUserToShared(toSafeSessionUser(newUserRecord));
  } catch {
    // Non-blocking sync
  }

  return toSafeSessionUser(newUserRecord);
}

export function updateRegisteredUserRecord(email, updates = {}) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail) return null;

  const users = loadRegisteredUsers();
  let updatedRecord = null;
  const nextUsers = users.map((u) => {
    if (String(u.email || '').toLowerCase() === normalizedEmail) {
      updatedRecord = { ...u, ...updates, role: USER_ROLES.DATER };
      return updatedRecord;
    }
    return u;
  });

  if (updatedRecord) {
    saveRegisteredUsers(nextUsers);
    return toSafeSessionUser(updatedRecord);
  }
  return null;
}

/**
 * Authenticates against either registered accounts in localStorage or the built-in Dater demo account.
 */
export async function mockLogin({ email, password, role = USER_ROLES.DATER, quickDemo = false }) {
  await wait(240);

  if (quickDemo) {
    const targetDemo = DEMO_ACCOUNTS[role] || DEMO_ACCOUNTS[USER_ROLES.DATER];
    const { password: _p, ...safeDemo } = targetDemo;
    return {
      ...safeDemo,
      isDemo: true,
      onboardingCompleted: true,
      loggedInAt: new Date().toISOString(),
    };
  }

  const normalizedEmail = String(email || '').trim().toLowerCase();
  const inputPassword = String(password || '');

  const matchedDemo = Object.values(DEMO_ACCOUNTS).find(
    (acc) => acc.email.toLowerCase() === normalizedEmail
  );
  if (matchedDemo) {
    if (inputPassword !== matchedDemo.password) {
      throw new Error('Invalid email or password.');
    }
    const { password: _p, ...safeDemo } = matchedDemo;
    return {
      ...safeDemo,
      isDemo: true,
      onboardingCompleted: true,
      loggedInAt: new Date().toISOString(),
    };
  }

  const users = loadRegisteredUsers();
  const matchedUser = users.find(
    (u) => String(u.email || '').trim().toLowerCase() === normalizedEmail
  );

  if (matchedUser) {
    if (matchedUser.password !== inputPassword) {
      throw new Error('Invalid email or password.');
    }
    return {
      ...toSafeSessionUser(matchedUser),
      loggedInAt: new Date().toISOString(),
    };
  }

  // Frontend-only mode: if email wasn't previously registered locally, create a local demo Dater session
  const rawPrefix = String(email || 'member').trim().split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').trim();
  const derivedFirstName = rawPrefix
    ? rawPrefix.charAt(0).toUpperCase() + rawPrefix.slice(1)
    : 'Member';

  const quickUserRecord = {
    id: `USR-${Math.floor(10000 + Math.random() * 89999)}`,
    firstName: derivedFirstName,
    lastName: '',
    email: String(email || '').trim(),
    phone: '+91 98000 00000',
    gender: 'Woman',
    dob: '1997-04-14',
    age: 29,
    password: inputPassword,
    role: USER_ROLES.DATER,
    onboardingCompleted: true,
    journeyStage: 'Active Dater Member',
    createdAt: new Date().toISOString(),
  };

  saveRegisteredUsers([...users, quickUserRecord]);

  return {
    ...toSafeSessionUser(quickUserRecord),
    loggedInAt: new Date().toISOString(),
  };
}

export async function mockChangePassword({ email, currentPassword, newPassword }) {
  await wait(250);
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const daterDemo = DEMO_ACCOUNTS[USER_ROLES.DATER];
  if (normalizedEmail === daterDemo.email.toLowerCase()) {
    if (currentPassword !== daterDemo.password) {
      throw new Error('Current password is incorrect.');
    }
    return { success: true };
  }
  const users = loadRegisteredUsers();
  const matched = users.find((u) => String(u.email || '').toLowerCase() === normalizedEmail);
  if (!matched) {
    throw new Error('Account not found.');
  }
  if (matched.password !== currentPassword) {
    throw new Error('Current password is incorrect.');
  }
  updateRegisteredUserRecord(normalizedEmail, { password: String(newPassword) });
  return { success: true };
}

export async function mockRequestPasswordReset(email) {
  await wait(250);
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const users = loadRegisteredUsers();
  const matched = users.find((u) => String(u.email || '').toLowerCase() === normalizedEmail);
  const demoOtp = String(Math.floor(100000 + Math.random() * 900000));

  try {
    window.sessionStorage.setItem(
      RESET_OTP_KEY,
      JSON.stringify({
        email: normalizedEmail,
        otp: demoOtp,
        exists: Boolean(matched),
        expiresAt: Date.now() + 10 * 60 * 1000,
      })
    );
  } catch {
    // Ignore storage constraints
  }

  return {
    resendCooldownSeconds: 30,
    demoOtp: matched ? demoOtp : null,
    accountFound: Boolean(matched),
  };
}

export async function mockVerifyResetOtp({ email, otp }) {
  await wait(220);
  const normalizedEmail = String(email || '').trim().toLowerCase();
  let stored = null;
  try {
    stored = JSON.parse(window.sessionStorage.getItem(RESET_OTP_KEY) || 'null');
  } catch {
    stored = null;
  }

  if (
    !stored ||
    stored.email !== normalizedEmail ||
    !stored.exists ||
    Date.now() > stored.expiresAt ||
    stored.otp !== String(otp || '').trim()
  ) {
    throw new Error('Invalid or expired OTP code. Please verify the code shown above.');
  }

  return { resetToken: `demo-reset-${stored.otp}` };
}

export async function mockResetPassword({ email, newPassword }) {
  await wait(250);
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const updated = updateRegisteredUserRecord(normalizedEmail, { password: String(newPassword) });
  if (!updated) {
    throw new Error('Could not find that registered account.');
  }
  try {
    window.sessionStorage.removeItem(RESET_OTP_KEY);
  } catch {
    // Ignore storage constraints
  }
  return { success: true };
}

export async function mockSubmitContact(payload) {
  await wait(280);
  return {
    success: true,
    ticketId: `GMM-${Math.floor(100000 + Math.random() * 900000)}`,
    submittedAt: new Date().toISOString(),
    payload,
  };
}
