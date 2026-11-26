import { Navigate, useLocation, Outlet } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import { AccessDeniedPage } from "@/pages/AccessDeniedPage"

/**
 * Route wrapper that ensures the user is authenticated and possesses the required role.
 * Redirects unauthenticated users to /login preserving the return destination.
 * Displays explicit AccessDeniedPage for unauthorized roles to prevent unauthorized access.
 */
export function ProtectedRoute({ allowedRoles = null, children = null }) {
  const { user, loading, hasRole } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-full border-2 border-[#14B8A6] border-t-transparent animate-spin" />
          <span className="text-xs text-[#A1A1AA] font-mono">Authenticating session...</span>
        </div>
      </div>
    )
  }

  // Not logged in -> send to login preserving target
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role authorization strictly
  if (allowedRoles && !hasRole(allowedRoles)) {
    return <AccessDeniedPage requiredRole={Array.isArray(allowedRoles) ? allowedRoles.join(" or ") : allowedRoles} />
  }

  return children ? children : <Outlet />
}
