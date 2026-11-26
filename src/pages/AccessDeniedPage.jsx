import { Link } from "react-router-dom"
import { ShieldAlert, ArrowLeft, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"

export function AccessDeniedPage({ requiredRole = null }) {
  const { user, getDefaultRouteForRole } = useAuth()

  const userRole = user?.role ? user.role.toUpperCase() : "UNCLASSIFIED"
  const homeRoute = getDefaultRouteForRole(user?.role)

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8 text-center space-y-5 shadow-2xl">
        <div className="size-14 rounded-2xl bg-[#251010] border border-[#EF4444]/30 text-[#EF4444] flex items-center justify-center mx-auto">
          <ShieldAlert className="size-7" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#181818] border border-[#2A2A2A] text-[10px] font-semibold text-[#A1A1AA] uppercase tracking-wider font-mono">
            <Lock className="size-3 text-[#EF4444]" />
            Security Clearance Restricted
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
            Access Denied
          </h2>
          <p className="text-xs text-[#A1A1AA] leading-relaxed">
            Your current authenticated role (<strong>{userRole}</strong>) does not have authorization to access this municipal portal.
            {requiredRole && ` This endpoint requires ${requiredRole.toUpperCase()} credentials.`}
          </p>
        </div>

        <div className="pt-2">
          <Button
            nativeButton={false}
            render={
              <Link
                to={homeRoute}
                className="w-full h-10 bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all rounded-lg inline-flex items-center justify-center"
              >
                <ArrowLeft className="size-4" />
                <span>Return to Authorized Portal</span>
              </Link>
            }
          />
        </div>
      </div>
    </div>
  )
}
