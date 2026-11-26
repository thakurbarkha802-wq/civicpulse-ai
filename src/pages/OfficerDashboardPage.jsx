import { useState, useMemo, useEffect, useCallback } from "react"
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
  getCitizenComplaints as getFallbackComplaints,
  getOfficerAuditLogs,
} from "@/data/citizenData"
import { complaintService } from "@/services/complaintService"
import { dashboardService } from "@/services/dashboardService"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

export function OfficerDashboardPage() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const [complaints, setComplaints] = useState(() => getFallbackComplaints())
  const [dashboardWelcome, setDashboardWelcome] = useState(null)
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [investigationOpen, setInvestigationOpen] = useState(false)
  const [activeModalTab, setActiveModalTab] = useState("ai")
  const [auditLogs, setAuditLogs] = useState(() => getOfficerAuditLogs())
  const [isLiveApi, setIsLiveApi] = useState(false)

  const reloadData = useCallback(async () => {
    const res = await complaintService.getOfficerComplaints()
    if (res && Array.isArray(res.complaints)) {
      setComplaints(res.complaints)
      setIsLiveApi(res.isLiveBackend)
    }
    setAuditLogs(getOfficerAuditLogs())
  }, [])

  useEffect(() => {
    let isMounted = true
    complaintService.getOfficerComplaints().then((res) => {
      if (isMounted && res && Array.isArray(res.complaints)) {
        setComplaints(res.complaints)
        setIsLiveApi(res.isLiveBackend)
      }
    })
    dashboardService.getOfficerDashboard().then((res) => {
      if (isMounted && res.success && res.welcome) {
        setDashboardWelcome(res.welcome)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const handleOpenInvestigation = (complaint, mode = "ai") => {
    setSelectedComplaint(complaint)
    setActiveModalTab(mode === "ai" ? "ai" : "ripple")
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A]/90 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1C1C1C] shadow-xs">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              <ShieldAlert className="size-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
              {t("officer.commandBadge", "Officer Command Centre")}
            </span>
            <span className="text-[10px] font-semibold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-md font-mono">
              {user?.badgeNumber
                ? `${user.name} • Badge #${user.badgeNumber}`
                : `${user?.name || "Officer Elena Ramos"} • ${user?.designation || "Senior Triage Officer"}`}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight">
            {dashboardWelcome || t("officer.headerTitle", "Municipal Investigation & Dispatch Terminal")}
          </h2>
          <div className="flex items-center gap-2">
            <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
              {t("officer.headerDesc", "Investigate citizen grievances, evaluate AI ripple correlations, coordinate multi-agency field crews, and verify resolution evidence.")}
            </p>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${isLiveApi ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30" : "bg-[#1F1608] text-[#FBBF24] border-[#F59E0B]/30"}`}>
              {isLiveApi ? "Live Queue" : "Demo Data"}
            </span>
          </div>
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
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#111111] hover:bg-[#181818] border-[#222222] hover:border-[#2E2E2E] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <UserCheck className="size-3.5 text-[#2DD4BF]" />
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
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#111111] hover:bg-[#181818] border-[#222222] hover:border-[#2E2E2E] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <LayoutDashboard className="size-3.5 text-[#71717A]" />
                <span>{t("nav.overview", "Executive Overview")}</span>
              </Link>
            }
          />
        </div>
      </div>

      {/* 4 Officer Operational KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Critical & High Priority */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiCritical", "Critical & High")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#200F0F] text-[#F87171] border border-[#EF4444]/25">
                <AlertTriangle className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F87171] font-mono">
              {metrics.critical}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiCriticalSub", "Immediate safety & structural risks")}
            </p>
          </CardContent>
        </Card>

        {/* Awaiting Investigation */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiAwaiting", "Awaiting Triage")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#251A0A]/70 text-[#F59E0B] border border-[#F59E0B]/20">
                <Clock className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#FBBF24] font-mono">
              {metrics.awaiting}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiAwaitingSub", "New citizen submissions pending review")}
            </p>
          </CardContent>
        </Card>

        {/* Currently in Handling */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiInHandling", "In Active Triage")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#141414] text-[#2DD4BF] border border-[#222222]">
                <Activity className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#2DD4BF] font-mono">
              {metrics.inHandling}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiInHandlingSub", "Complaints in handling workflow (Demo)")}
            </p>
          </CardContent>
        </Card>

        {/* Verified Resolved */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("officer.kpiResolved", "Resolved Records")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0E2316]/70 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-400 font-mono">
              {metrics.resolved}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("officer.kpiResolvedSub", "Closed cases in demo database")}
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
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs">
          <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] pb-3 bg-[#080808]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-[#251A0A] text-[#F59E0B] border border-[#F59E0B]/30">
                  <History className="size-3.5" />
                </span>
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                  {t("officer.auditLogTitle", "Recent Investigation & Triage Audit Trail")}
                </CardTitle>
              </div>
              <span className="text-[11px] font-mono text-[#71717A] bg-[#141414] border border-[#222222] px-2 py-0.5 rounded-md">
                {auditLogs.length} {t("officer.auditEntries", "Entries")}
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2 bg-[#0A0A0A]">
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] hover:border-[#282828] text-xs transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-[#F8FAFC]">{log.action}</span>
                    <span className="font-mono text-[10px] text-[#2DD4BF] bg-[#0D2926] px-1.5 py-0.5 rounded border border-[#0D9488]/30">
                      {log.complaintId}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A1A1AA]">{log.details}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-[#71717A] font-mono block">
                    {log.timestamp}
                  </span>
                  <span className="text-[10px] text-[#2DD4BF] font-medium font-mono">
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
        initialTab={activeModalTab}
      />
    </div>
  )
}
