import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LanguageProvider } from "@/context/LanguageContext"
import { AuthProvider } from "@/context/AuthContext"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { PublicRoute } from "@/components/auth/PublicRoute"
import { AppLayout } from "@/components/layout/AppLayout"
import { LoginPage } from "@/pages/LoginPage"
import { RegisterPage } from "@/pages/RegisterPage"
import { ForgotPasswordPage } from "@/pages/ForgotPasswordPage"
import { OverviewPage } from "@/pages/OverviewPage"
import { ComplaintsPage } from "@/pages/ComplaintsPage"
import { RippleExplorerPage } from "@/pages/RippleExplorerPage"
import { AnalyticsPage } from "@/pages/AnalyticsPage"
import { DepartmentsPage } from "@/pages/DepartmentsPage"
import { SettingsPage } from "@/pages/SettingsPage"
import { CitizenPortalPage } from "@/pages/CitizenPortalPage"
import { OfficerDashboardPage } from "@/pages/OfficerDashboardPage"
import { AdminDashboardPage } from "@/pages/AdminDashboardPage"

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Authentication Routes */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <RegisterPage />
                  </PublicRoute>
                }
              />
              <Route
                path="/forgot-password"
                element={
                  <PublicRoute>
                    <ForgotPasswordPage />
                  </PublicRoute>
                }
              />

              {/* Protected Application Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<OverviewPage />} />
                <Route path="overview" element={<Navigate to="/" replace />} />
                <Route
                  path="citizen"
                  element={
                    <ProtectedRoute allowedRoles={["citizen", "officer", "admin"]}>
                      <CitizenPortalPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="officer"
                  element={
                    <ProtectedRoute allowedRoles={["officer", "admin"]}>
                      <OfficerDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="admin"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="complaints" element={<ComplaintsPage />} />
                <Route path="ripple-explorer" element={<RippleExplorerPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="departments" element={<DepartmentsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}
