import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DaterLayout from '../layouts/DaterLayout';
import GuardianLayout from '../layouts/GuardianLayout';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import JoinGuardianTeamPage from '../pages/public/JoinGuardianTeamPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ActivateGuardianAccountPage from '../pages/auth/ActivateGuardianAccountPage';

import Dashboard from '../pages/dater/Dashboard';
import Profile from '../pages/dater/Profile';
import Photos from '../pages/dater/Photos';
import Preferences from '../pages/dater/Preferences';
import Discover from '../pages/dater/Discover';
import Likes from '../pages/dater/Likes';
import Matches from '../pages/dater/Matches';
import Messages from '../pages/dater/Messages';
import Engage from '../pages/dater/Engage';
import Guardian from '../pages/dater/Guardian';
import Notifications from '../pages/dater/Notifications';
import Settings from '../pages/dater/Settings';

import GuardianDashboard from '../pages/guardian/GuardianDashboard';
import Assignments from '../pages/guardian/Assignments';
import Couples from '../pages/guardian/Couples';
import CoupleDetails from '../pages/guardian/CoupleDetails';
import ActiveCases from '../pages/guardian/ActiveCases';
import Reports from '../pages/guardian/Reports';
import Escalations from '../pages/guardian/Escalations';
import CompletedCases from '../pages/guardian/CompletedCases';
import Wallet from '../pages/guardian/Wallet';
import Withdrawals from '../pages/guardian/Withdrawals';
import GuardianNotifications from '../pages/guardian/Notifications';
import GuardianProfile from '../pages/guardian/GuardianProfile';
import GuardianSettings from '../pages/guardian/GuardianSettings';

import {
  VerificationLayout,
  VerificationDashboard,
  IncomingRequests,
  VerificationCases,
  VerificationCaseDetail,
  GuardianReports,
  Investigations,
  CompletedVerification,
  VerificationNotifications,
  VerificationWallet,
  VerificationWithdrawals,
  VerificationProfile,
  VerificationSettings,
} from '../pages/verification';

import {
  AdminLayout,
  AdminDashboard,
  AllUsers,
  UserDetail,
  DaterManagement,
  GuardianManagement,
  GuardianApplications,
  VerificationTeamManagement,
  MatchesPage,
  EngagementsPage,
  GuardianAssignmentsPage,
  ReportsComplaints,
  ReportDetail,
  VerificationOversight,
  AdminInvestigations,
  FinanceOverview,
  CommissionManagement,
  WalletManagement,
  TransactionsPage,
  AdminWithdrawals,
  AdminNotifications,
  AuditLogs,
  SystemSettings,
  AdminProfile,
} from '../pages/admin';

import RoleGuard from '../components/auth/RoleGuard';
import { USER_ROLES } from '../services/mockAuthService';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Landing & Auth Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/join-guardian-team" element={<JoinGuardianTeamPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/guardian/activate-account" element={<ActivateGuardianAccountPage />} />
        <Route path="/guardian/activate-account/:token" element={<ActivateGuardianAccountPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Dater Panel Routes */}
      <Route
        path="/dater"
        element={
          <RoleGuard allowedRoles={[USER_ROLES.DATER]}>
            <DaterLayout />
          </RoleGuard>
        }
      >
        <Route index element={<Navigate to="/dater/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="photos" element={<Photos />} />
        <Route path="preferences" element={<Preferences />} />
        <Route path="discover" element={<Discover />} />
        <Route path="likes" element={<Likes />} />
        <Route path="matches" element={<Matches />} />
        <Route path="messages" element={<Messages />} />
        <Route path="engage" element={<Engage />} />
        <Route path="guardian" element={<Guardian />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dater/dashboard" replace />} />
      </Route>

      {/* Guardian Panel Routes */}
      <Route
        path="/guardian"
        element={
          <RoleGuard allowedRoles={[USER_ROLES.GUARDIAN]}>
            <GuardianLayout />
          </RoleGuard>
        }
      >
        <Route index element={<Navigate to="/guardian/dashboard" replace />} />
        <Route path="dashboard" element={<GuardianDashboard />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="couples" element={<Couples />} />
        <Route path="couples/:id" element={<CoupleDetails />} />
        <Route path="active-cases" element={<ActiveCases />} />
        <Route path="reports" element={<Reports />} />
        <Route path="escalations" element={<Escalations />} />
        <Route path="completed-cases" element={<CompletedCases />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="withdrawals" element={<Withdrawals />} />
        <Route path="notifications" element={<GuardianNotifications />} />
        <Route path="profile" element={<GuardianProfile />} />
        <Route path="settings" element={<GuardianSettings />} />
        <Route path="*" element={<Navigate to="/guardian/dashboard" replace />} />
      </Route>

      {/* Verification Team Panel Routes */}
      <Route
        path="/verification"
        element={
          <RoleGuard allowedRoles={[USER_ROLES.VERIFICATION_TEAM]}>
            <VerificationLayout />
          </RoleGuard>
        }
      >
        <Route index element={<Navigate to="/verification/dashboard" replace />} />
        <Route path="dashboard" element={<VerificationDashboard />} />
        <Route path="requests" element={<IncomingRequests />} />
        <Route path="cases" element={<VerificationCases />} />
        <Route path="cases/:id" element={<VerificationCaseDetail />} />
        <Route path="reports" element={<GuardianReports />} />
        <Route path="investigations" element={<Investigations />} />
        <Route path="completed" element={<CompletedVerification />} />
        <Route path="notifications" element={<VerificationNotifications />} />
        <Route path="wallet" element={<VerificationWallet />} />
        <Route path="withdrawals" element={<VerificationWithdrawals />} />
        <Route path="profile" element={<VerificationProfile />} />
        <Route path="settings" element={<VerificationSettings />} />
        <Route path="*" element={<Navigate to="/verification/dashboard" replace />} />
      </Route>

      {/* Super Admin Control Centre Routes */}
      <Route
        path="/admin"
        element={
          <RoleGuard allowedRoles={[USER_ROLES.SUPER_ADMIN]}>
            <AdminLayout />
          </RoleGuard>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AllUsers />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="daters" element={<DaterManagement />} />
        <Route path="guardians" element={<GuardianManagement />} />
        <Route path="guardian-applications" element={<GuardianApplications />} />
        <Route path="verification-team" element={<VerificationTeamManagement />} />
        <Route path="matches" element={<MatchesPage />} />
        <Route path="engagements" element={<EngagementsPage />} />
        <Route path="assignments" element={<GuardianAssignmentsPage />} />
        <Route path="verification" element={<VerificationOversight />} />
        <Route path="reports" element={<ReportsComplaints />} />
        <Route path="reports/:id" element={<ReportDetail />} />
        <Route path="investigations" element={<AdminInvestigations />} />
        <Route path="finance" element={<FinanceOverview />} />
        <Route path="revenue" element={<FinanceOverview />} />
        <Route path="commissions" element={<CommissionManagement />} />
        <Route path="wallets" element={<WalletManagement />} />
        <Route path="withdrawals" element={<AdminWithdrawals />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="settings" element={<SystemSettings />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
