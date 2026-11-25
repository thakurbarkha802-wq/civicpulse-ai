import { Building2 } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/context/LanguageContext"

const DEPARTMENTS = [
  { name: "Water Works & Hydrology", lead: "Eng. Rajiv Sharma", activeCrews: 8, openTickets: 42, sla: "94%" },
  { name: "Roads & Structural Maintenance", lead: "Maria Gonzalez", activeCrews: 12, openTickets: 68, sla: "89%" },
  { name: "Traffic Management & Transit", lead: "David Kim", activeCrews: 6, openTickets: 29, sla: "96%" },
  { name: "Sanitation & Waste Management", lead: "Amina Yusuf", activeCrews: 14, openTickets: 31, sla: "92%" },
  { name: "Electrical & Municipal Grid", lead: "Carlos Mendoza", activeCrews: 5, openTickets: 18, sla: "95%" },
]

export function DepartmentsPage() {
  const { t, tDepartment } = useLanguage()

  return (
    <div className="space-y-6">
      <div className="bg-[#0A0A0A] p-5 sm:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
            {t("departmentsPage.agencyRoster", "Agency Roster")}
          </span>
          <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#292929] px-2 py-0.5 rounded-full">
            {t("brand.mockBadge", "Mock Simulation Data")}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-1">
          {t("departmentsPage.title", "Participating Municipal Departments")}
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-2xl leading-relaxed">
          {t("departmentsPage.description", "Coordinating multi-agency dispatch workflows and synchronizing cross-department field teams.")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEPARTMENTS.map((dept) => (
          <Card key={dept.name} className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#14B8A6]/40 transition-colors">
            <CardHeader className="p-4 border-b border-[#222222] bg-[#080808]">
              <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                <Building2 className="size-4 text-[#14B8A6]" />
                {tDepartment(dept.name)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2 text-xs text-[#A1A1AA]">
              <div className="flex justify-between">
                <span className="text-[#71717A]">{t("departmentsPage.operationsLead", "Operations Lead:")}</span>
                <span className="font-medium text-[#F8FAFC]">{dept.lead}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">{t("departmentsPage.activeFieldCrews", "Active Field Crews:")}</span>
                <span className="font-mono text-[#F8FAFC]">{dept.activeCrews} {t("departmentsPage.deployed", "deployed")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">{t("departmentsPage.activeWorkOrders", "Active Work Orders:")}</span>
                <span className="font-mono text-[#F8FAFC]">{dept.openTickets} {t("departmentsPage.tickets", "tickets")}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#222222] font-semibold text-[#14B8A6]">
                <span className="text-[#71717A]">{t("departmentsPage.slaCompliance", "SLA Compliance:")}</span>
                <span>{dept.sla}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
