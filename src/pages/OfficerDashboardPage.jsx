import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  Activity,
  CheckCircle2,
  UserCheck,
  LayoutDashboard,
  History,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { InvestigationQueue } from "@/components/officer/InvestigationQueue"
import { DepartmentWorkloadSummary } from "@/components/officer/DepartmentWorkloadSummary"
import { ComplaintInvestigationModal } from "@/components/officer/ComplaintInvestigationModal"
import {
  getCitizenComplaints,
  getOfficerAuditLogs,
} from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

export function OfficerDashboardPage() {
  const { t } = useLanguage()
  const [complaints, setComplaints] = useState(() => getCitizenComplaints())
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [investigationOpen, setInvestigationOpen] = useState(false)
  const [auditLogs, setAuditLogs] = useState(() => getOfficerAuditLogs())

  const reloadData = () => {
    setComplaints(getCitizenComplaints())
    setAuditLogs(getOfficerAuditLogs())
  }

  const handleOpenInvestigation = (complaint) => {
    setSelectedComplaint(complaint)
    setInvestigationOpen(true)
  }

  const handleComplaintUpdated = (updatedRecord) => {
    reloadData()
    setSelectedComplaint(updatedRecord)
  }

  // Calculate Officer Metrics
  const metrics = useMemo(() => {
    const total = complaints.length
    const critical = complaints.filter(
      (c) => (c.priority === "Critical" || c.priority === "High") && c.status !== "Resolved"
    ).length
    const awaiting = complaints.filter((c) => c.status === "Submitted").length
    const inHandling = complaints.filter(
      (c) => c.status === "Under Review" || c.status === "In Progress"
    ).length
    const resolved = complaints.filter((c) => c.status === "Resolved").length

    return { total, critical, awaiting, inHandling, resolved }
  }, [complaints])

  return (
    <div className="space-y-6">
      {/* Officer Command Centre Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A] p-5 md:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40">
              <ShieldAlert className="size-3.5 text-[#2DD4BF]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              {t("officer.commandBadge", "Officer Command Centre")}
            </span>
            <span className="text-[10px] font-semibold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/40 px-2 py-0.5 rounded-full">
              {t("officer.badgeNumber", "Officer Elena Ramos • Badge #OP-4412")}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-0.5">
            {t("officer.headerTitle", "Municipal Investigation & Dispatch Terminal")}
          </h2>
          <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
            {t("officer.headerDesc", "Investigate citizen grievances, evaluate AI ripple correlations, coordinate multi-agency field crews, and verify resolution evidence.")}
          </p>
        </div>

        {/* Role & Navigation Switches */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to="/citizen"
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#101010] hover:bg-[#171717] border-[#292929] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg"
              >
                <UserCheck className="size-3.5 text-[#14B8A6]" />
                <span>{t("officer.btnCitizenView", "Citizen View")}</span>
              </Link>
            }
          />

          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to="/"
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#101010] hover:bg-[#171717] border-[#292929] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg"
              >
                <LayoutDashboard className="size-3.5 text-[#71717A]" />
                <span>{t("nav.overview", "Executive Overview")}</span>
              </Link>
            }
          />
        </div>
      </div>

      {/* 4 Officer Operational KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Critical & High Priority */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiCritical", "Critical & High")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#200F0F] text-[#F87171]">
                <AlertTriangle className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F87171]">
              {metrics.critical}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiCriticalSub", "Immediate safety & structural risks")}
            </p>
          </CardContent>
        </Card>

        {/* Awaiting Investigation */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiAwaiting", "Awaiting Triage")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#251A0A] text-[#F59E0B]">
                <Clock className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#FBBF24]">
              {metrics.awaiting}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiAwaitingSub", "New citizen submissions pending review")}
            </p>
          </CardContent>
        </Card>

        {/* Currently in Handling */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiInHandling", "In Handling")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#141414] text-[#14B8A6]">
                <Activity className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#14B8A6]">
              {metrics.inHandling}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiInHandlingSub", "Active field crew interventions")}
            </p>
          </CardContent>
        </Card>

        {/* Verified Resolved */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiResolved", "Evidence Verified")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0E2316] text-emerald-400">
                <CheckCircle2 className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-400">
              {metrics.resolved}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiResolvedSub", "Completed and inspected")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Department Workload Summary */}
      <section aria-label="Department Workload">
        <DepartmentWorkloadSummary complaints={complaints} />
      </section>

      {/* Investigation Queue */}
      <section aria-label="Investigation Queue">
        <InvestigationQueue
          complaints={complaints}
          onSelectComplaint={handleOpenInvestigation}
        />
      </section>

      {/* Recent Officer Action Audit Log */}
      {auditLogs.length > 0 && (
        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 sm:p-5 border-b border-[#222222] pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-[#1C1C1C] text-[#F8FAFC]">
                  <History className="size-4 text-[#F59E0B]" />
                </span>
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                  {t("officer.auditLogTitle", "Recent Investigation & Triage Audit Trail")}
                </CardTitle>
              </div>
              <span className="text-[11px] font-mono text-[#71717A]">
                {auditLogs.length} {t("officer.auditEntries", "Entries")}
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2">
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between gap-3 p-3 rounded-lg bg-[#141414] border border-[#222222] text-xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#F8FAFC]">{log.action}</span>
                    <span className="font-mono text-[10px] text-[#A1A1AA] bg-[#1C1C1C] px-1.5 py-0.5 rounded border border-[#292929]">
                      {log.complaintId}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A1A1AA]">{log.details}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-[#71717A] font-mono block">
                    {log.timestamp}
                  </span>
                  <span className="text-[10px] text-[#14B8A6] font-medium">
                    {log.officer}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Complaint Investigation Modal */}
      <ComplaintInvestigationModal
        complaint={selectedComplaint}
        open={investigationOpen}
        onOpenChange={setInvestigationOpen}
        onComplaintUpdated={handleComplaintUpdated}
      />
    </div>
  )
}
