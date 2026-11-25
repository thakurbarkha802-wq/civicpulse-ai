import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"

/**
 * Route wrapper for public auth pages (/login, /register, /forgot-password).
 * If user is already authenticated, redirects them directly to their role dashboard.
 */
export function PublicRoute({ children = null }) {
  const { user, loading, getDefaultRouteForRole } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="size-8 rounded-full border-2 border-[#14B8A6] border-t-transparent animate-spin" />
      </div>
    )
  }

  if (user) {
    const target = getDefaultRouteForRole(user.role)
    return <Navigate to={target} replace />
  }

  return children ? children : <Outlet />
}
