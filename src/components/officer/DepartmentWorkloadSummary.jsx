import { Building2, Users, Wrench, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/context/LanguageContext"

export function DepartmentWorkloadSummary({ complaints = [] }) {
  const { t, tDepartment, tCategory } = useLanguage()

  const departments = [
    {
      name: "Department of Roads & Structural Maintenance",
      code: "Roads",
      iconColor: "text-amber-600 bg-amber-50",
      activeCrews: 4,
    },
    {
      name: "Water Works & Hydrology Board",
      code: "Water",
      iconColor: "text-teal-600 bg-teal-50",
      activeCrews: 3,
    },
    {
      name: "Municipal Electrical Grid Authority",
      code: "Electricity",
      iconColor: "text-yellow-600 bg-yellow-50",
      activeCrews: 2,
    },
    {
      name: "Public Works & Flood Mitigation",
      code: "Drainage",
      iconColor: "text-blue-600 bg-blue-50",
      activeCrews: 3,
    },
    {
      name: "Sanitation & Waste Management",
      code: "Sanitation",
      iconColor: "text-emerald-600 bg-emerald-50",
      activeCrews: 5,
    },
  ]

  return (
    <Card className="bg-[#101010] border border-[#222222] shadow-xs">
      <CardHeader className="p-4 sm:p-5 border-b border-[#222222] pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#171717] border border-[#292929] text-white">
              <Building2 className="size-3.5 text-[#14B8A6]" />
            </span>
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
              {t("officer.workloadTitle", "Departmental Workload & Crew Allocation")}
            </CardTitle>
          </div>
          <span className="text-[11px] font-medium text-[#71717A] font-mono">
            {t("officer.activeCrewsDeployed", "17 Active Crews Deployed")}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {departments.map((dept) => {
            const count = complaints.filter(
              (c) => c.category === dept.code && c.status !== "Resolved"
            ).length

            return (
              <div
                key={dept.name}
                className="p-3 rounded-xl border border-[#222222] bg-[#141414] hover:border-[#14B8A6]/40 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="p-1.5 rounded-lg text-xs font-semibold bg-[#171717] border border-[#292929] text-[#14B8A6]">
                    {tCategory(dept.code)}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#14B8A6]">
                    {count} {t("officer.openTickets", "Open")}
                  </span>
                </div>

                <div className="text-xs font-semibold text-[#F8FAFC] line-clamp-1">
                  {tDepartment(dept.name)}
                </div>

                <div className="flex justify-between items-center text-[10px] text-[#71717A] pt-1 border-t border-[#222222]">
                  <span>{t("admin.tabDepartments", "Field Crews")}:</span>
                  <span className="font-semibold text-[#F8FAFC] font-mono">
                    {dept.activeCrews} Units
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

