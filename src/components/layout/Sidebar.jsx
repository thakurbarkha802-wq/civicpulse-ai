import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  FileText,
  Network,
  BarChart3,
  Building2,
  Settings,
  Radio,
  UserCheck,
  ShieldAlert,
  Landmark,
} from "lucide-react"
import { CivicLogo } from "./CivicLogo"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

const CORE_NAV_ITEMS = [
  {
    to: "/",
    key: "nav.overview",
    fallback: "Overview",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    to: "/complaints",
    key: "nav.complaints",
    fallback: "Complaints",
    icon: FileText,
    badge: "128",
    badgeColor: "amber",
  },
  {
    to: "/ripple-explorer",
    key: "nav.rippleExplorer",
    fallback: "Civic Ripple Explorer",
    icon: Network,
    badge: "Model",
    badgeColor: "teal",
    highlight: true,
  },
  {
    to: "/analytics",
    key: "nav.analytics",
    fallback: "Analytics",
    icon: BarChart3,
    badge: null,
  },
  {
    to: "/departments",
    key: "nav.departments",
    fallback: "Departments",
    icon: Building2,
    badge: "8 Active",
    badgeColor: "slate",
  },
]

const ROLE_NAV_ITEMS = [
  {
    to: "/admin",
    key: "nav.adminCommand",
    fallback: "Admin Command",
    icon: Landmark,
    badge: "Gov",
    badgeColor: "amber",
    roles: ["admin"],
  },
  {
    to: "/officer",
    key: "nav.officerQueue",
    fallback: "Officer Queue",
    icon: ShieldAlert,
    badge: "Triage",
    badgeColor: "amber",
    roles: ["officer", "admin"],
  },
  {
    to: "/citizen",
    key: "nav.citizenPortal",
    fallback: "Citizen Portal",
    icon: UserCheck,
    badge: "Public",
    badgeColor: "teal",
    roles: ["citizen", "officer", "admin"],
  },
]

const SYSTEM_NAV_ITEMS = [
  {
    to: "/settings",
    key: "nav.settings",
    fallback: "Settings",
    icon: Settings,
    badge: null,
  },
]

export function Sidebar({ onNavigate, className = "" }) {
  const { t } = useLanguage()
  const { user } = useAuth()

  const userRole = user?.role ? String(user.role).trim().toLowerCase() : null

  const visibleRoleItems = ROLE_NAV_ITEMS.filter(
    (item) => !item.roles || (userRole && item.roles.map((r) => r.toLowerCase()).includes(userRole))
  )

  const renderNavItem = (item) => {
    const Icon = item.icon
    const label = t(item.key, item.fallback)
    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={onNavigate}
        end={item.to === "/"}
        className={({ isActive }) =>
          `group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all duration-150 overflow-hidden cursor-pointer ${
            isActive
              ? "bg-[#121212] text-[#F8FAFC] border border-[#14B8A6]/25 shadow-xs"
              : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#0E0E0E] border border-transparent"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {/* Subtle left active indicator bar */}
            {isActive && (
              <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-[#14B8A6]" />
            )}

            <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-1.5">
              <span
                className={`size-7 flex items-center justify-center rounded-lg transition-colors shrink-0 ${
                  isActive
                    ? "text-[#14B8A6] bg-[#0D2926] border border-[#0D9488]/25"
                    : "text-[#71717A] group-hover:text-[#A1A1AA] group-hover:bg-[#141414]"
                }`}
              >
                <Icon className="size-4 shrink-0" />
              </span>
              <span
                className="truncate leading-normal tracking-normal font-medium"
                title={label}
              >
                {label}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {item.badge && (
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-colors ${
                    item.badgeColor === "amber"
                      ? "bg-[#1F1608] text-[#FBBF24] border-[#F59E0B]/30"
                      : item.badgeColor === "teal"
                      ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30"
                      : "bg-[#141414] text-[#A1A1AA] border-[#222222]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {isActive && (
                <span className="size-1.5 rounded-full bg-[#14B8A6]" />
              )}
            </div>
          </>
        )}
      </NavLink>
    )
  }

  return (
    <aside
      className={`w-72 bg-[#070707] text-[#A1A1AA] flex flex-col h-full border-r border-[#1A1A1A] select-none ${className}`}
    >
      {/* Brand Header */}
      <div className="p-4 sm:p-5 border-b border-[#1A1A1A] bg-[#050505]">
        <CivicLogo showTagline={true} />
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#1F1F1F_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#1F1F1F] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        {/* Core Operations Section */}
        <div className="space-y-1">
          <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
            {t("nav.coreOperations", "Core Operations")}
          </div>
          {CORE_NAV_ITEMS.map(renderNavItem)}
        </div>

        {/* Role Portals Section (Visible only when user role grants permissions) */}
        {visibleRoleItems.length > 0 && (
          <div className="space-y-1 pt-1 border-t border-[#141414]">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
              {t("nav.rolePortals", "Role Command")}
            </div>
            {visibleRoleItems.map(renderNavItem)}
          </div>
        )}

        {/* System Settings Section */}
        <div className="space-y-1 pt-1 border-t border-[#141414]">
          <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
            {t("nav.settings", "System")}
          </div>
          {SYSTEM_NAV_ITEMS.map(renderNavItem)}
        </div>
      </nav>

      {/* Bottom Civic Intelligence Indicator Card (Genuine Product Metadata) */}
      <div className="p-3 border-t border-[#1A1A1A] bg-[#050505]">
        <div className="rounded-xl bg-[#0B0B0B] border border-[#1C1C1C] p-3 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[#F8FAFC] font-medium text-xs">
              <Radio className="size-3.5 text-[#14B8A6]" />
              <span>{t("sidebar.pulseEngine", "Pulse Engine")}</span>
            </span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 font-mono">
              {t("sidebar.engineActive", "v1.0.0")}
            </span>
          </div>
          <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
            {t("sidebar.engineDesc", "Real-time multi-agency clustering across 12 municipal wards.")}
          </p>
          <div className="pt-2 border-t border-[#171717] flex items-center justify-between text-[11px] text-[#71717A]">
            <span>{t("sidebar.clusterSla", "Operational SLA:")}</span>
            <span className="text-[#F8FAFC] font-mono font-medium">{t("sidebar.uptime", "24h Triage")}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
