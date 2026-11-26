import { useState, useMemo, useEffect, useCallback } from "react"
import { Link } from "react-router-dom"
import {
  Landmark,
  FileText,
  AlertTriangle,
  Building2,
  ShieldCheck,
  UserCheck,
  ShieldAlert,
  LayoutDashboard,
  Search,
  ArrowRightLeft,
  Clock,
  Inbox,
  History,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { StatusBadge } from "@/components/common/StatusBadge"
import { DepartmentManagementCard } from "@/components/admin/DepartmentManagementCard"
import { WardDistributionCard } from "@/components/admin/WardDistributionCard"
import { ComplaintReassignmentModal } from "@/components/admin/ComplaintReassignmentModal"
import { ResolutionOversightPanel } from "@/components/admin/ResolutionOversightPanel"
import { AdminAnalyticsPanel } from "@/components/admin/AdminAnalyticsPanel"
import { AdminAuditTrailPanel } from "@/components/admin/AdminAuditTrailPanel"
import {
  getCitizenComplaints,
  getOfficerAuditLogs,
  CITIZEN_CATEGORIES,
  CITIZEN_STATUSES,
  MUNICIPAL_DEPARTMENTS,
} from "@/data/citizenData"
import { dashboardService } from "@/services/dashboardService"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

const SEVERITY_WEIGHT = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
}

export function AdminDashboardPage() {
  const { t, tStatus, tCategory, tWard, tDepartment } = useLanguage()
  const { user } = useAuth()
  const [complaints, setComplaints] = useState(() => getCitizenComplaints())
  const [auditLogs, setAuditLogs] = useState(() => getOfficerAuditLogs())
  const [backendAdminData, setBackendAdminData] = useState(null)
  const [isLiveApi, setIsLiveApi] = useState(false)
  const [activeTab, setActiveTab] = useState("command")

  // Assignment workflow state
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [reassignTarget, setReassignTarget] = useState(null)
  const [reassignOpen, setReassignOpen] = useState(false)

  const reloadData = useCallback(() => {
    setComplaints(getCitizenComplaints())
    setAuditLogs(getOfficerAuditLogs())
    dashboardService.getAdminDashboard().then((res) => {
      if (res && res.success) {
        setBackendAdminData(res)
        setIsLiveApi(res.isLiveBackend)
      }
    })
  }, [])

  useEffect(() => {
    let isMounted = true
    dashboardService.getAdminDashboard().then((res) => {
      if (isMounted && res && res.success) {
        setBackendAdminData(res)
        setIsLiveApi(res.isLiveBackend)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  // Admin KPIs (Merges live backend metrics when available with local baseline)
  const metrics = useMemo(() => {
    if (backendAdminData?.stats) {
      return {
        total: backendAdminData.stats.total_complaints ?? complaints.length,
        unresolved: backendAdminData.stats.unresolved_complaints ?? complaints.filter((c) => c.status !== "Resolved").length,
        activeDepts: backendAdminData.departments ? Object.keys(backendAdminData.departments).length : new Set(complaints.map((c) => c.category)).size,
        evidenceVerified: backendAdminData.stats.evidence_verified ?? complaints.filter(
          (c) =>
            c.resolutionEvidence &&
            (c.resolutionEvidence.verified || c.resolutionEvidence.adminCertified)
        ).length,
      }
    }

    const total = complaints.length
    const unresolved = complaints.filter((c) => c.status !== "Resolved").length
    const activeDepts = new Set(complaints.map((c) => c.category)).size
    const evidenceVerified = complaints.filter(
      (c) =>
        c.resolutionEvidence &&
        (c.resolutionEvidence.verified || c.resolutionEvidence.adminCertified)
    ).length

    return { total, unresolved, activeDepts, evidenceVerified }
  }, [complaints, backendAdminData])

  // Assignment Queue
  const assignmentQueue = useMemo(() => {
    let result = complaints.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase()
        return (
          item.id.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.ward?.toLowerCase().includes(q) ||
          item.assignedDepartment?.toLowerCase().includes(q)
        )
      }
      return true
    })

    return result.sort((a, b) => {
      const wa = SEVERITY_WEIGHT[a.priority] || 1
      const wb = SEVERITY_WEIGHT[b.priority] || 1
      return wb - wa
    })
  }, [complaints, statusFilter, categoryFilter, searchTerm])

  const handleOpenReassign = (complaint) => {
    setReassignTarget(complaint)
    setReassignOpen(true)
  }

  const handleReassigned = () => {
    reloadData()
  }

  const handleResolutionChanged = () => {
    reloadData()
  }

  // Recent admin activity
  const recentAdminLogs = auditLogs.filter(
    (log) =>
      log.officer === "Dr. Maya Chen" ||
      log.action.includes("REASSIGNMENT") ||
      log.action.includes("CERTIFICATION") ||
      log.action.includes("RE-INSPECTION")
  )

  return (
    <div className="space-y-6">
      {/* Admin Command Centre Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A] p-5 md:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40">
              <Landmark className="size-3.5 text-[#2DD4BF]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              {t("admin.commandBadge", "Municipal Administration Command")}
            </span>
            <span className="text-[10px] font-semibold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/40 px-2 py-0.5 rounded-full">
              {user?.name ? `${user.name} • ${user?.id?.toUpperCase() || "ADM-01"}` : t("admin.adminBadge", "Dr. Maya Chen • ADM-01")}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-0.5">
            {t("admin.headerTitle", "Administrative Command & Governance Centre")}
          </h2>
          <div className="flex items-center gap-2">
            <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
              {t("admin.headerDesc", "Manage department coordination, complaint assignment dispatch, resolution certification, and administrative audit governance.")}
            </p>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${isLiveApi ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30" : "bg-[#1F1608] text-[#FBBF24] border-[#F59E0B]/30"}`}>
              {isLiveApi ? "Live Backend Stats" : "Demo Simulation Data"}
            </span>
          </div>
        </div>

        {/* Role Navigation Switches */}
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
                <span>{t("admin.btnCitizenPortal", "Citizen View")}</span>
              </Link>
            }
          />
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to="/officer"
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#101010] hover:bg-[#171717] border-[#292929] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg"
              >
                <ShieldAlert className="size-3.5 text-[#F59E0B]" />
                <span>{t("admin.btnOfficerPortal", "Officer Queue")}</span>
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
                <span>{t("nav.overview", "Overview")}</span>
              </Link>
            }
          />
        </div>
      </div>

      {/* 4 Admin KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Complaints */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("admin.kpiTotal", "Total Complaints")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0D2926] text-[#2DD4BF]">
                <FileText className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {metrics.total}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("admin.kpiTotalSub", "All logged grievances across 12 wards")}
            </p>
          </CardContent>
        </Card>

        {/* Unresolved Workload */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("admin.kpiUnresolved", "Unresolved")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#200F0F] text-[#F87171]">
                <AlertTriangle className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F87171]">
              {metrics.unresolved}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("admin.kpiUnresolvedSub", "Requiring assignment or field action")}
            </p>
          </CardContent>
        </Card>

        {/* Active Departments */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("admin.kpiActiveDepts", "Active Depts")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0D2926] text-[#2DD4BF]">
                <Building2 className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#14B8A6]">
              {metrics.activeDepts} / {MUNICIPAL_DEPARTMENTS.length}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("admin.kpiActiveDeptsSub", "Departments with active workload")}
            </p>
          </CardContent>
        </Card>

        {/* Evidence-Verified Resolutions */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("admin.kpiCertified", "Verified")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0E2316] text-emerald-400">
                <ShieldCheck className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-400">
              {metrics.evidenceVerified}
            </div>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">
              {t("admin.kpiCertifiedSub", "Evidence-verified resolutions")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Admin Dashboard Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#222222] pb-2">
          <TabsList className="bg-[#0A0A0A] border border-[#222222] p-1 rounded-xl">
            <TabsTrigger value="command" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#292929] transition-all">
              <Landmark className="size-3 mr-1" />
              {t("admin.tabCommand", "Command Centre")}
            </TabsTrigger>
            <TabsTrigger value="assignment" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#292929] transition-all">
              <ArrowRightLeft className="size-3 mr-1" />
              {t("admin.tabAssignments", "Assignment")} ({complaints.length})
            </TabsTrigger>
            <TabsTrigger value="oversight" className="text-xs font-medium px-3 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#202020] data-[state=active]:text-[#F8FAFC]">
              <ShieldCheck className="size-3 mr-1" />
              {t("admin.tabOversight", "Resolution")}
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs font-medium px-3 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#202020] data-[state=active]:text-[#F8FAFC]">
              <LayoutDashboard className="size-3 mr-1" />
              {t("admin.tabAnalytics", "Analytics")}
            </TabsTrigger>
            <TabsTrigger value="audit" className="text-xs font-medium px-3 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#202020] data-[state=active]:text-[#F8FAFC]">
              <History className="size-3 mr-1" />
              {t("admin.tabAudit", "Audit Trail")}
            </TabsTrigger>
          </TabsList>

          <span className="text-[11px] text-[#71717A] hidden sm:inline">
            {t("brand.metroWards", "Municipal Admin • Metro Central")}
          </span>
        </div>

        {/* Tab 1: Executive Command & Overview */}
        <TabsContent value="command" className="space-y-5 m-0">
          <DepartmentManagementCard complaints={complaints} />
          <WardDistributionCard complaints={complaints} />

          {/* Recent Admin Activity */}
          {recentAdminLogs.length > 0 && (
            <Card className="bg-[#101010] border border-[#222222] shadow-xs">
              <CardHeader className="p-4 sm:p-5 border-b border-[#222222]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded bg-[#1C1C1C] text-[#F8FAFC]">
                      <Clock className="size-3.5" />
                    </span>
                    <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                      {t("officer.pastOfficerNotesTitle", "Recent Administrative Activity")}
                    </CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab("audit")}
                    className="text-xs text-[#14B8A6] hover:text-[#2DD4BF] hover:bg-[#171717] cursor-pointer"
                  >
                    {t("nav.viewAllActivity", "View Full Audit Trail →")}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 space-y-2">
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {recentAdminLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start justify-between gap-3 p-2 rounded-lg bg-[#141414] border border-[#222222] text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#F8FAFC]">{log.action}</span>
                          <span className="font-mono text-[10px] text-[#A1A1AA] bg-[#1C1C1C] px-1.5 rounded border border-[#292929]">
                            {log.complaintId}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#A1A1AA] line-clamp-1">{log.details}</p>
                      </div>
                      <span className="text-[10px] text-[#71717A] shrink-0 font-mono">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Tab 2: Complaint Assignment & Dispatch */}
        <TabsContent value="assignment" className="m-0 space-y-4">
          <Card className="bg-[#101010] border border-[#222222] shadow-xs overflow-hidden">
            <CardHeader className="p-4 sm:p-5 border-b border-[#222222] bg-[#101010]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded bg-[#080808] text-white border border-[#222222]">
                      <ArrowRightLeft className="size-3.5 text-[#F59E0B]" />
                    </span>
                    <CardTitle className="text-base font-semibold text-[#F8FAFC] tracking-tight">
                      {t("admin.assignmentTitle", "Complaint Assignment & Dispatch")}
                    </CardTitle>
                    <span className="text-xs font-mono font-bold bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40 px-2 py-0.5 rounded-full">
                      {assignmentQueue.length} {t("nav.complaints", "Complaints")}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    {t("admin.assignmentDesc", "Assign or reassign complaints to municipal departments. All changes are recorded in the governance audit trail.")}
                  </p>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3 border-t border-[#222222]">
                <div className="relative lg:col-span-2">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#71717A]" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t("common.searchPlaceholder", "Search by ID, title, ward, department...")}
                    className="h-8 pl-8 text-xs bg-[#171717] border-[#292929] text-[#F8FAFC] placeholder:text-[#71717A] rounded-lg focus-visible:ring-1 focus-visible:ring-[#0D9488]"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-8 px-2.5 rounded-lg border border-[#292929] bg-[#171717] text-xs text-[#F8FAFC] focus:ring-1 focus:ring-[#0D9488]"
                >
                  <option value="all">{t("common.allStatuses", "All Statuses")}</option>
                  {CITIZEN_STATUSES.map((st) => (
                    <option key={st} value={st}>{tStatus(st)}</option>
                  ))}
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-8 px-2.5 rounded-lg border border-[#292929] bg-[#171717] text-xs text-[#F8FAFC] focus:ring-1 focus:ring-[#0D9488]"
                >
                  <option value="all">{t("categories.all", "All Categories")}</option>
                  {CITIZEN_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{tCategory(cat)}</option>
                  ))}
                </select>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {assignmentQueue.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-[#080808] border-b border-[#222222] text-[#71717A] select-none">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold w-28">{t("officer.colRef", "Ticket ID")}</th>
                        <th className="py-2.5 px-4 font-semibold min-w-48">{t("citizen.fieldTitle", "Title")}</th>
                        <th className="py-2.5 px-4 font-semibold">{t("admin.colCategory", "Category")}</th>
                        <th className="py-2.5 px-4 font-semibold">{t("citizen.fieldWard", "Ward")}</th>
                        <th className="py-2.5 px-4 font-semibold">{t("admin.colPriority", "Severity")}</th>
                        <th className="py-2.5 px-4 font-semibold">{t("admin.colStatus", "Status")}</th>
                        <th className="py-2.5 px-4 font-semibold">{t("admin.colAssignedDept", "Assigned Department")}</th>
                        <th className="py-2.5 px-4 text-right font-semibold">{t("admin.colAction", "Action")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222222]">
                      {assignmentQueue.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-[#171717]/80 transition-colors group"
                        >
                          <td className="py-3 px-4 font-mono font-bold text-[#A1A1AA] whitespace-nowrap">
                            {item.id}
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-[#F8FAFC] line-clamp-1 group-hover:text-[#14B8A6] transition-colors">
                              {item.title}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-[10px] font-medium text-[#2DD4BF] bg-[#0D2926] px-2 py-0.5 rounded border border-[#0D9488]/30">
                              {tCategory(item.category)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[11px] text-[#A1A1AA] whitespace-nowrap">
                            {item.ward ? tWard(item.ward?.split("•")[0]?.trim()) : "—"}
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge status={item.priority || "Medium"} />
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge status={item.status} />
                          </td>
                          <td className="py-3 px-4 text-[11px] text-[#A1A1AA]">
                            <span className="line-clamp-1">{item.assignedDepartment ? tDepartment(item.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")}</span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <Button
                              size="sm"
                              onClick={() => handleOpenReassign(item)}
                              className="text-xs h-7 px-2.5 bg-[#171717] hover:bg-[#222222] text-[#F8FAFC] border border-[#292929] gap-1 cursor-pointer"
                            >
                              <ArrowRightLeft className="size-3" />
                              <span>{t("admin.btnReassignTicket", "Reassign")}</span>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-[#71717A]">
                  <Inbox className="size-8 mx-auto text-[#333333] mb-2" />
                  <h4 className="text-xs font-semibold text-[#A1A1AA]">{t("common.noRecordsFound", "No complaints match current filters")}</h4>
                  <p className="text-[11px] text-[#71717A] mt-0.5">
                    {t("common.tryAdjustingFilters", "Adjust your search, status, or category to view complaints.")}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Resolution Oversight & Certification */}
        <TabsContent value="oversight" className="m-0">
          <ResolutionOversightPanel
            complaints={complaints}
            onDataChanged={handleResolutionChanged}
          />
        </TabsContent>

        {/* Tab 4: Analytics */}
        <TabsContent value="analytics" className="m-0">
          <AdminAnalyticsPanel complaints={complaints} />
        </TabsContent>

        {/* Tab 5: Audit Trail & Governance */}
        <TabsContent value="audit" className="m-0">
          <AdminAuditTrailPanel auditLogs={auditLogs} />
        </TabsContent>
      </Tabs>

      {/* Reassignment Modal */}
      <ComplaintReassignmentModal
        complaint={reassignTarget}
        open={reassignOpen}
        onOpenChange={setReassignOpen}
        onReassigned={handleReassigned}
      />
    </div>
  )
}
