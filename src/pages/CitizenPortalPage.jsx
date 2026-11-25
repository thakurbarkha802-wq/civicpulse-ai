import { useState } from "react"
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
import { getCitizenComplaints } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

export function CitizenPortalPage() {
  const { t, tCategory } = useLanguage()
  const [complaints, setComplaints] = useState(() => getCitizenComplaints())
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const reloadComplaints = () => {
    setComplaints(getCitizenComplaints())
  }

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
    <div className="space-y-6">
      {/* Citizen Welcome & Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A] p-5 md:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40">
              <UserCheck className="size-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              {t("citizen.welcomeBadge", "Citizen Engagement Portal")}
            </span>
            <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#292929] px-2 py-0.5 rounded-full">
              {t("citizen.wardBadge", "Ward 4 Community Hub")}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-0.5">
            {t("citizen.welcomeTitle", "Welcome, Citizen Sarah Jenkins")}
          </h2>
          <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
            {t("citizen.welcomeDesc", "Report public infrastructure concerns, track municipal field progress, and view verified resolution evidence.")}
          </p>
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
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#101010] hover:bg-[#171717] border-[#292929] gap-1.5 inline-flex items-center px-3.5 py-1.5 rounded-lg"
              >
                <ArrowLeft className="size-3.5" />
                <span>{t("common.returnOverview", "Return to Overview")}</span>
              </Link>
            }
          />

          <Button
            size="sm"
            onClick={() => setActiveTab("report")}
            className="text-xs font-medium bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1.5 shadow-xs cursor-pointer px-3.5 py-1.5 rounded-lg"
          >
            <Plus className="size-4" />
            <span>{t("citizen.logNewProblem", "Report a Problem")}</span>
          </Button>
        </div>
      </div>

      {/* Citizen Summary Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Submitted */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.submitted", "Submitted")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#251A0A] text-[#F59E0B]">
                <Clock className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {statusCounts.submitted}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiSubmitted", "Submitted (Awaiting Triage)")}
            </p>
          </CardContent>
        </Card>

        {/* Under Review */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.underReview", "Under Review")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0D2926] text-[#2DD4BF]">
                <FileText className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {statusCounts.underReview}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiUnderReview", "Under Review / Assigned")}
            </p>
          </CardContent>
        </Card>

        {/* In Progress */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.inProgress", "In Progress")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#171717] text-[#14B8A6]">
                <Activity className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {statusCounts.inProgress}
            </div>
            <p className="text-[11px] text-[#A1A1AA] mt-1">
              {t("citizen.kpiInProgress", "In Progress / Field Crew")}
            </p>
          </CardContent>
        </Card>

        {/* Resolved */}
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
                {t("status.resolved", "Resolved")}
              </span>
              <span className="p-1.5 rounded-lg bg-[#0E2316] text-emerald-400">
                <CheckCircle2 className="size-4" />
              </span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {statusCounts.resolved}
            </div>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">
              {t("citizen.kpiResolved", "Physically Resolved")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#222222] pb-2">
          <TabsList className="bg-[#0A0A0A] border border-[#222222] p-1 rounded-xl">
            <TabsTrigger value="overview" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#292929] transition-all">
              {t("citizen.tabOverview", "Dashboard Overview")}
            </TabsTrigger>
            <TabsTrigger value="my-complaints" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#292929] transition-all">
              {t("citizen.tabMyComplaints", "My Complaints")} ({complaints.length})
            </TabsTrigger>
            <TabsTrigger value="report" className="text-xs font-medium px-3.5 py-1.5 rounded-lg text-[#A1A1AA] data-[state=active]:bg-[#171717] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#292929] transition-all">
              + {t("citizen.tabReport", "Report a Problem")}
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Citizen Dashboard Overview */}
        <TabsContent value="overview" className="space-y-6 m-0">
          {/* Quick Recent Activity Section */}
          <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#222222] pb-3">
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
                className="text-xs text-[#14B8A6] hover:text-[#2DD4BF] hover:bg-[#171717] cursor-pointer"
              >
                {t("citizen.viewAllGrievances", "View All Complaints")} →
              </Button>
            </div>

            <div className="space-y-3">
              {recentComplaints.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenDetails(item)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg border border-[#222222] hover:border-[#0D9488]/40 hover:bg-[#141414] transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#F8FAFC] bg-[#1C1C1C] px-2 py-0.5 rounded border border-[#292929]">
                        {item.id}
                      </span>
                      <span className="text-xs font-medium text-[#14B8A6]">
                        {tCategory(item.category)}
                      </span>
                      <span className="text-[#333333]">•</span>
                      <span className="text-xs text-[#71717A]">
                        {item.submittedDate}
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#A1A1AA] flex items-center gap-1">
                      <MapPin className="size-3 text-[#71717A] shrink-0" />
                      {item.locationAddress}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                    <StatusBadge status={item.status} />
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs h-7 px-2.5 text-[#A1A1AA] hover:text-[#F8FAFC] bg-[#171717] hover:bg-[#202020] border-[#292929]"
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
            <Card className="bg-[#101010] border border-[#222222] shadow-xs">
              <CardHeader className="p-4 border-b border-[#222222]">
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#14B8A6]" />
                  {t("citizen.physicalRepairEvidence", "Civic Resolution Standards")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2.5 text-xs text-[#A1A1AA]">
                <p>
                  {t("citizen.evidencePendingDesc", "CivicPulse enforces verified evidence requirements before any issue is closed.")}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-[#222222] text-[11px]">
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

            <Card className="bg-[#101010] border border-[#222222] shadow-xs">
              <CardHeader className="p-4 border-b border-[#222222]">
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <Sparkles className="size-4 text-[#14B8A6]" />
                  {t("citizen.aiCorrelationTitle", "AI Clustering in Action")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2.5 text-xs text-[#A1A1AA]">
                <p>
                  {t("citizen.aiCorrelationNotice", "When you report an issue, CivicPulse checks for adjacent utility leaks or road damage.")}
                </p>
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
          <ComplaintSubmissionForm
            onSuccess={handleComplaintSubmitted}
            onCancel={() => setActiveTab("my-complaints")}
          />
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
