import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { ProtectedRoute } from '@/router/ProtectedRoute'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { useAuthStore } from '@/store/authStore'
import './index.css'

function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh', width: '100%',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 22, backgroundColor: '#0A0A0B',
    }}>
      <span style={{
        fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 36,
        color: '#C9A84C', letterSpacing: '0.5px',
        animation: 'butler-pulse 1.5s ease-in-out infinite',
      }}>Butler</span>
      <div style={{
        width: 26, height: 26, borderRadius: '50%',
        border: '2px solid rgba(201,168,76,0.22)', borderTopColor: '#C9A84C',
        animation: 'butler-spin 0.8s linear infinite',
      }} />
      <style>{`
        @keyframes butler-spin { to { transform: rotate(360deg); } }
        @keyframes butler-pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
      `}</style>
    </div>
  )
}

// Restores session from localStorage before rendering any protected route.
// Shows a full-page loader while the /users/me/ call is in flight.
function AuthInitializer({ children }) {
  const initialize = useAuthStore((s) => s.initialize)
  const isLoading = useAuthStore((s) => s.isLoading)

  useEffect(() => {
    initialize()
  }, [initialize])

  if (isLoading) {
    return <PageLoader />
  }

  return children
}

const LandingPage = lazy(() => import('@/features/landing/LandingPage'))
const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const OnboardingFlow = lazy(() => import('@/features/onboarding/OnboardingFlow'))
const ForgotPasswordPage = lazy(() => import('@/features/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/features/auth/ResetPasswordPage'))
const SubscribePage = lazy(() => import('@/features/onboarding/SubscribePage'))
const BecomeDriverPage = lazy(() => import('@/features/onboarding/BecomeDriverPage'))
const DriverPendingPage = lazy(() => import('@/features/driver/DriverPendingPage'))
const TermsPage = lazy(() => import('@/features/legal/TermsPage'))
const PrivacyPage = lazy(() => import('@/features/legal/PrivacyPage'))
const ClientDashboard = lazy(() => import('@/features/client/ClientDashboard'))
const NewRequestPage = lazy(() => import('@/features/client/NewRequestPage'))
const MyRequestsPage = lazy(() => import('@/features/client/MyRequestsPage'))
const RequestDetailPage = lazy(() => import('@/features/client/RequestDetailPage'))
const SettingsPage = lazy(() => import('@/features/client/SettingsPage'))
const OperatorDashboard = lazy(() => import('@/features/operator/OperatorDashboard'))
const OperatorQueuePage = lazy(() => import('@/features/operator/OperatorQueuePage'))
const OperatorActivePage = lazy(() => import('@/features/operator/OperatorActivePage'))
const OperatorClientManagement = lazy(() => import('@/features/operator/OperatorClientManagement'))
const OperatorDriverManagement = lazy(() => import('@/features/operator/OperatorDriverManagement'))
const DriverDashboard = lazy(() => import('@/features/driver/DriverDashboard'))
const DriverTasksPage = lazy(() => import('@/features/driver/DriverTasksPage'))
const DriverCompletedPage = lazy(() => import('@/features/driver/DriverCompletedPage'))
const TaskDetailPage = lazy(() => import('@/features/driver/TaskDetailPage'))
const DriverSettingsPage = lazy(() => import('@/features/driver/DriverSettingsPage'))
const AdminDashboard = lazy(() => import('@/features/admin/AdminDashboard'))
const AdminUsersPage = lazy(() => import('@/features/admin/AdminUsersPage'))
const AdminRequestsPage = lazy(() => import('@/features/admin/AdminRequestsPage'))
const AdminDriversPage = lazy(() => import('@/features/admin/AdminDriversPage'))
const AdminSubscriptionsPage = lazy(() => import('@/features/admin/AdminSubscriptionsPage'))
const AdminRevenuePage = lazy(() => import('@/features/admin/AdminRevenuePage'))
const AdminSettingsPage = lazy(() => import('@/features/admin/AdminSettingsPage'))
const NotFoundPage = lazy(() => import('@/features/NotFoundPage'))

function RoleRedirect() {
  const { currentUser } = useAuthStore()
  const role = currentUser?.role || 'client'

  const defaultRoutes = {
    client: '/dashboard',
    operator: '/operator',
    driver: '/driver',
    admin: '/admin',
  }

  return <Navigate to={defaultRoutes[role]} replace />
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthInitializer>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Landing */}
              <Route path="/" element={<LandingPage />} />

              {/* Public */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<OnboardingFlow />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/subscribe" element={<SubscribePage />} />
              <Route path="/become-driver" element={<BecomeDriverPage />} />
              <Route path="/driver/pending" element={<DriverPendingPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />

              {/* App Shell (requires auth) */}
              <Route element={<AppShell />}>
                <Route path="/app" element={<RoleRedirect />} />

                {/* Client */}
                <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['client']}><ClientDashboard /></ProtectedRoute>} />
                <Route path="/requests/new" element={<ProtectedRoute allowedRoles={['client']}><NewRequestPage /></ProtectedRoute>} />
                <Route path="/requests" element={<ProtectedRoute allowedRoles={['client']}><MyRequestsPage /></ProtectedRoute>} />
                <Route path="/requests/:id" element={<ProtectedRoute allowedRoles={['client']}><RequestDetailPage /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute allowedRoles={['client']}><SettingsPage /></ProtectedRoute>} />

                {/* Operator */}
                <Route path="/operator" element={<ProtectedRoute allowedRoles={['operator']}><OperatorDashboard /></ProtectedRoute>} />
                <Route path="/operator/queue" element={<ProtectedRoute allowedRoles={['operator']}><OperatorQueuePage /></ProtectedRoute>} />
                <Route path="/operator/active" element={<ProtectedRoute allowedRoles={['operator']}><OperatorActivePage /></ProtectedRoute>} />
                <Route path="/operator/clients" element={<ProtectedRoute allowedRoles={['operator']}><OperatorClientManagement /></ProtectedRoute>} />
                <Route path="/operator/drivers" element={<ProtectedRoute allowedRoles={['operator']}><OperatorDriverManagement /></ProtectedRoute>} />

                {/* Driver */}
                <Route path="/driver" element={<ProtectedRoute allowedRoles={['driver']}><DriverDashboard /></ProtectedRoute>} />
                <Route path="/driver/tasks" element={<ProtectedRoute allowedRoles={['driver']}><DriverTasksPage /></ProtectedRoute>} />
                <Route path="/driver/tasks/:id" element={<ProtectedRoute allowedRoles={['driver']}><TaskDetailPage /></ProtectedRoute>} />
                <Route path="/driver/completed" element={<ProtectedRoute allowedRoles={['driver']}><DriverCompletedPage /></ProtectedRoute>} />
                <Route path="/driver/settings" element={<ProtectedRoute allowedRoles={['driver']}><DriverSettingsPage /></ProtectedRoute>} />

                {/* Admin */}
                <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsersPage /></ProtectedRoute>} />
                <Route path="/admin/requests" element={<ProtectedRoute allowedRoles={['admin']}><AdminRequestsPage /></ProtectedRoute>} />
                <Route path="/admin/drivers" element={<ProtectedRoute allowedRoles={['admin']}><AdminDriversPage /></ProtectedRoute>} />
                <Route path="/admin/subscriptions" element={<ProtectedRoute allowedRoles={['admin']}><AdminSubscriptionsPage /></ProtectedRoute>} />
                <Route path="/admin/revenue" element={<ProtectedRoute allowedRoles={['admin']}><AdminRevenuePage /></ProtectedRoute>} />
                <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSettingsPage /></ProtectedRoute>} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AuthInitializer>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
