import { useState, useEffect, useCallback } from "react"
import { Link } from "react-router-dom"
import {
  Plus,
  ArrowLeft,
  FileText,
  Clock,
  Activity,
  CheckCircle2,
  Sparkles,
  MapPin,
  ShieldCheck,
  UserCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ComplaintSubmissionForm } from "@/components/citizen/ComplaintSubmissionForm"
import { MyComplaintsList } from "@/components/citizen/MyComplaintsList"
import { StatusBadge } from "@/components/common/StatusBadge"
import { ComplaintDetailModal } from "@/components/citizen/ComplaintDetailModal"
import { getCitizenComplaints as getFallbackComplaints } from "@/data/citizenData"
import { complaintService } from "@/services/complaintService"
import { dashboardService } from "@/services/dashboardService"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

export function CitizenPortalPage() {
  const { t, tCategory } = useLanguage()
  const { user } = useAuth()
  const [complaints, setComplaints] = useState(() => getFallbackComplaints())
  const [dashboardWelcome, setDashboardWelcome] = useState(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [isLiveApi, setIsLiveApi] = useState(false)

  const reloadComplaints = useCallback(async () => {
    const res = await complaintService.getCitizenComplaints()
    if (res && Array.isArray(res.complaints)) {
      setComplaints(res.complaints)
      setIsLiveApi(res.isLiveBackend)
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    complaintService.getCitizenComplaints().then((res) => {
      if (isMounted && res && Array.isArray(res.complaints)) {
        setComplaints(res.complaints)
        setIsLiveApi(res.isLiveBackend)
      }
    })
    dashboardService.getCitizenDashboard().then((res) => {
      if (isMounted && res.success && res.welcome) {
        setDashboardWelcome(res.welcome)
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const handleComplaintSubmitted = (_newRecord) => {
    reloadComplaints()
    setActiveTab("my-complaints")
  }

  const handleOpenDetails = (complaint) => {
    setSelectedComplaint(complaint)
    setDetailOpen(true)
  }

  // Calculate status counts
  const statusCounts = {
    total: complaints.length,
    submitted: complaints.filter((c) => c.status === "Submitted").length,
    underReview: complaints.filter((c) => c.status === "Under Review").length,
    inProgress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  }

  const recentComplaints = complaints.slice(0, 3)

  return (
    <div className="space-y-6 max-w-full min-w-0">
      {/* Citizen Welcome & Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A]/90 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1C1C1C] shadow-xs">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              <UserCheck className="size-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
              {t("citizen.welcomeBadge", "Citizen Engagement Portal")}
            </span>
            <span className="text-[10px] font-medium text-[#71717A] bg-[#121212] border border-[#1F1F1F] px-2 py-0.5 rounded-md font-mono">
              {user?.ward || t("citizen.wardBadge", "Ward 4 Community Hub")}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight">
            {dashboardWelcome || (user?.name
              ? `${t("citizen.welcomePrefix", "Welcome,")} ${user.name}`
              : t("citizen.welcomeTitle", "Welcome, Citizen Sarah Jenkins"))}
          </h2>
          <div className="flex items-center gap-2">
            <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
              {t("citizen.welcomeDesc", "Report public infrastructure concerns, track municipal field progress, and view verified resolution evidence.")}
            </p>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${isLiveApi ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30" : "bg-[#1F1608] text-[#FBBF24] border-[#F59E0B]/30"}`}>
              {isLiveApi ? "Live Backend" : "Demo Data"}
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to="/"
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#111111] hover:bg-[#181818] border-[#222222] hover:border-[#2E2E2E] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="size-3.5" />
                <span>{t("common.returnOverview", "Return to Overview")}</span>
              </Link>
            }
          />

          <Button
            size="sm"
            onClick={() => setActiveTab("report")}
            className="text-xs font-medium bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1.5 shadow-xs cursor-pointer px-3.5 py-1.5 rounded-lg transition-colors"
          >
            <Plus className="size-4" />
            <span>{t("citizen.logNewProblem", "Report a Problem")}</span>
          </Button>
        </div>
      </div>

      {/* Citizen Summary Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Submitted */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.submitted", "Submitted")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#251A0A]/70 text-[#F59E0B] border border-[#F59E0B]/20">
                <Clock className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC] font-mono">
              {statusCounts.submitted}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiSubmitted", "Submitted (Awaiting Triage)")}
            </p>
          </CardContent>
        </Card>

        {/* Under Review */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.underReview", "Under Review")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0D2926]/70 text-[#2DD4BF] border border-[#0D9488]/25">
                <FileText className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC] font-mono">
              {statusCounts.underReview}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiUnderReview", "Under Review / Assigned")}
            </p>
          </CardContent>
        </Card>

        {/* In Progress */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.inProgress", "In Progress")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#141414] text-[#14B8A6] border border-[#222222]">
                <Activity className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC] font-mono">
              {statusCounts.inProgress}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiInProgress", "In Progress / Field Crew")}
            </p>
          </CardContent>
        </Card>

        {/* Resolved */}
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] hover:border-[#282828] shadow-xs transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.resolved", "Resolved")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0E2316]/70 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-400 font-mono">
              {statusCounts.resolved}
            </div>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">
              {t("citizen.kpiResolved", "Physically Resolved")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 max-w-full min-w-0">
        <div className="w-full max-w-full min-w-0 overflow-x-auto pb-2 border-b border-[#1C1C1C] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <TabsList className="bg-[#0A0A0A] border border-[#1C1C1C] p-1 rounded-xl inline-flex w-max">
            <TabsTrigger value="overview" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] transition-all shrink-0">
              {t("citizen.tabOverview", "Dashboard Overview")}
            </TabsTrigger>
            <TabsTrigger value="my-complaints" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] transition-all shrink-0">
              {t("citizen.tabMyComplaints", "My Complaints")} ({complaints.length})
            </TabsTrigger>
            <TabsTrigger value="report" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] transition-all shrink-0">
              + {t("citizen.tabReport", "Report a Problem")}
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Citizen Dashboard Overview */}
        <TabsContent value="overview" className="space-y-6 m-0">
          {/* Quick Recent Activity Section */}
          <div className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
              <div>
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  {t("citizen.recentActivityTitle", "Recent Complaint Activity")}
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-0.5">
                  {t("citizen.recentActivityDesc", "Latest status updates on your submitted neighborhood reports.")}
                </p>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveTab("my-complaints")}
                className="text-xs text-[#2DD4BF] hover:text-white hover:bg-[#141414] cursor-pointer rounded-lg px-2.5 py-1"
              >
                {t("citizen.viewAllGrievances", "View All Complaints")} →
              </Button>
            </div>

            <div className="space-y-3">
              {recentComplaints.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenDetails(item)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-[#1A1A1A] hover:border-[#0D9488]/40 bg-[#0C0C0C] hover:bg-[#121212] transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold text-[#F8FAFC] bg-[#141414] px-2 py-0.5 rounded-md border border-[#222222]">
                        {item.id}
                      </span>
                      <span className="text-xs font-medium text-[#2DD4BF]">
                        {tCategory(item.category)}
                      </span>
                      <span className="text-[#333333]">•</span>
                      <span className="text-xs text-[#71717A] font-mono">
                        {item.submittedDate}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#A1A1AA] flex items-center gap-1.5">
                      <MapPin className="size-3 text-[#71717A] shrink-0" />
                      <span>{item.locationAddress}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                    <StatusBadge status={item.status} />
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-3 text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#141414] hover:bg-[#1C1C1C] border-[#222222] rounded-lg cursor-pointer"
                    >
                      {t("common.viewDetails", "Track")}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Citizen Civic Intelligence & SLA Standards Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs">
              <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A]">
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                    <ShieldCheck className="size-3.5" />
                  </span>
                  <span>{t("citizen.physicalRepairEvidence", "Civic Resolution Standards")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 space-y-2.5 text-xs text-[#A1A1AA]">
                <p className="leading-relaxed">
                  {t("citizen.evidencePendingDesc", "CivicPulse enforces verified evidence requirements before any issue is closed.")}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-[#1A1A1A] text-[11px]">
                  <div className="flex items-center gap-2 text-[#A1A1AA]">
                    <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />
                    <span>{t("citizen.sitePhotoNote", "No repair is certified without physical photographic proof.")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#A1A1AA]">
                    <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />
                    <span>{t("citizen.verifiedOnSite", "Direct notification sent to citizen upon on-site verification.")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs">
              <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A]">
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                    <Sparkles className="size-3.5" />
                  </span>
                  <span>{t("citizen.aiCorrelationTitle", "AI Clustering in Action")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 space-y-2.5 text-xs text-[#A1A1AA]">
                <p className="leading-relaxed">
                  {t("citizen.aiCorrelationNotice", "When you report an issue, CivicPulse checks for adjacent utility leaks or road damage.")}
                </p>
                <div className="pt-2 border-t border-[#1A1A1A] flex items-center gap-1.5 text-[11px] text-[#71717A] font-mono">
                  <span>Cluster Engine:</span>
                  <span className="text-[#2DD4BF]">Acoustic & Vibration Sensors Active</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: My Complaints Search & Filter */}
        <TabsContent value="my-complaints" className="m-0">
          <MyComplaintsList
            complaints={complaints}
            onOpenReportModal={() => setActiveTab("report")}
          />
        </TabsContent>

        {/* Tab 3: Complaint Submission Form */}
        <TabsContent value="report" className="m-0 max-w-3xl mx-auto">
          {user?.role?.toLowerCase() === "admin" ? (
            <div className="bg-[#0A0A0A] border border-[#262626] rounded-2xl p-6 sm:p-8 text-center space-y-4">
              <div className="size-12 rounded-xl bg-[#1F1608] border border-[#F59E0B]/30 text-[#FBBF24] flex items-center justify-center mx-auto">
                <ShieldCheck className="size-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#F8FAFC]">
                  Administrative Preview Mode
                </h3>
                <p className="text-xs text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                  Administrator accounts possess read-only oversight permissions in the Citizen Portal and cannot submit grievances as a resident. Use Admin Command for municipal operations.
                </p>
              </div>
              <Button
                size="sm"
                onClick={() => setActiveTab("my-complaints")}
                className="bg-[#1C1C1C] hover:bg-[#262626] text-[#F8FAFC] text-xs font-semibold"
              >
                View Registered Grievances
              </Button>
            </div>
          ) : (
            <ComplaintSubmissionForm
              onSuccess={handleComplaintSubmitted}
              onCancel={() => setActiveTab("my-complaints")}
            />
          )}
        </TabsContent>
      </Tabs>

      {/* Complaint Detail Modal */}
      <ComplaintDetailModal
        complaint={selectedComplaint}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  )
}
