import { useMemo } from "react"
import {
  Building2,
  Users,
  HardHat,
  Mail,
  TrendingUp,
  AlertTriangle,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MUNICIPAL_DEPARTMENTS } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

function getCapacityBadge(active, base, t) {
  const ratio = active / base
  if (ratio >= 0.9) {
    return {
      label: t("admin.tabDepartments", "Near Capacity"),
      className: "bg-[#2A1215] text-[#EF4444] border-[#EF4444]/30",
    }
  }
  if (ratio >= 0.65) {
    return {
      label: "Moderate",
      className: "bg-[#251A0A] text-[#F59E0B] border-[#F59E0B]/30",
    }
  }
  return {
    label: "Optimal",
    className: "bg-[#0F291E] text-[#22C55E] border-[#22C55E]/30",
  }
}

export function DepartmentManagementCard({ complaints = [] }) {
  const { t, tDepartment, tCategory } = useLanguage()

  const departmentStats = useMemo(() => {
    return MUNICIPAL_DEPARTMENTS.map((dept) => {
      const deptComplaints = complaints.filter(
        (c) => c.category === dept.category
      )
      const openCount = deptComplaints.filter(
        (c) => c.status !== "Resolved"
      ).length
      const resolvedCount = deptComplaints.filter(
        (c) => c.status === "Resolved"
      ).length
      const criticalCount = deptComplaints.filter(
        (c) =>
          (c.priority === "Critical" || c.priority === "High") &&
          c.status !== "Resolved"
      ).length
      const capacity = getCapacityBadge(dept.activeCrews, dept.baseCapacity, t)

      return {
        ...dept,
        openCount,
        resolvedCount,
        criticalCount,
        totalCount: deptComplaints.length,
        capacity,
      }
    })
  }, [complaints, t])

  return (
    <Card className="bg-[#101010] border border-[#222222] shadow-xs">
      <CardHeader className="p-4 sm:p-5 border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#171717] border border-[#292929] text-white">
              <Building2 className="size-4 text-[#14B8A6]" />
            </span>
            <div>
              <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                {t("admin.tabDepartments", "Department Coordination & Capacity")}
              </CardTitle>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                {t("admin.headerDesc", "Active municipal departments, crew allocation and workload capacity indicators.")}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#14B8A6] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-full">
            {MUNICIPAL_DEPARTMENTS.length} {t("nav.departments", "Departments")}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {departmentStats.map((dept) => (
            <div
              key={dept.id}
              className="p-4 rounded-xl border border-[#222222] bg-[#141414] hover:border-[#14B8A6]/40 hover:shadow-xs transition-all space-y-3"
            >
              {/* Department Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 space-y-0.5">
                  <span className="text-[10px] font-semibold text-[#14B8A6] uppercase tracking-wider">
                    {tCategory(dept.category)}
                  </span>
                  <h4 className="text-xs font-bold text-[#F8FAFC] line-clamp-2 leading-snug">
                    {tDepartment(dept.name)}
                  </h4>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border shrink-0 ${dept.capacity.className}`}
                >
                  {dept.capacity.label}
                </Badge>
              </div>

              <Separator className="bg-[#222222]" />

              {/* Lead & Contact */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <HardHat className="size-3 text-[#71717A] shrink-0" />
                  <span className="font-semibold text-[#F8FAFC]">{dept.lead}</span>
                </div>
                <div className="text-[10px] text-[#71717A] ml-[18px]">
                  {dept.title}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#71717A]">
                  <Mail className="size-3 text-[#71717A] shrink-0" />
                  <span className="truncate">{dept.contact}</span>
                </div>
              </div>

              <Separator className="bg-[#222222]" />

              {/* Workload Metrics */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-sm font-bold text-[#14B8A6]">{dept.openCount}</div>
                  <div className="text-[9px] text-[#71717A] font-medium">{t("officer.openTickets", "Open")}</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#22C55E]">{dept.resolvedCount}</div>
                  <div className="text-[9px] text-[#71717A] font-medium">{t("status.resolved", "Resolved")}</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#EF4444]">{dept.criticalCount}</div>
                  <div className="text-[9px] text-[#71717A] font-medium">{t("status.critical", "Critical")}</div>
                </div>
              </div>

              {/* Crew Capacity Bar */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] text-[#A1A1AA]">
                  <span className="flex items-center gap-1">
                    <Users className="size-3 text-[#71717A]" />
                    {t("admin.tabDepartments", "Active Crews")}
                  </span>
                  <span className="font-mono font-bold text-[#F8FAFC]">
                    {dept.activeCrews} / {dept.baseCapacity}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#1C1C1C] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0D9488] transition-all"
                    style={{
                      width: `${Math.min(100, (dept.activeCrews / dept.baseCapacity) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

