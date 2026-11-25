import { useState, useMemo } from "react"
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Building2,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Inbox,
  Eye,
  Plus,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StatusBadge } from "@/components/common/StatusBadge"
import { ComplaintDetailModal } from "./ComplaintDetailModal"
import { CITIZEN_CATEGORIES } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

export function MyComplaintsList({ complaints = [], onOpenReportModal }) {
  const { t, tStatus, tCategory, tWard } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)

  // Status Counts
  const counts = useMemo(() => {
    return {
      all: complaints.length,
      Submitted: complaints.filter((c) => c.status === "Submitted").length,
      "Under Review": complaints.filter((c) => c.status === "Under Review").length,
      "In Progress": complaints.filter((c) => c.status === "In Progress").length,
      Resolved: complaints.filter((c) => c.status === "Resolved").length,
    }
  }, [complaints])

  // Filtered complaints
  const filtered = useMemo(() => {
    return complaints.filter((item) => {
      // Status filter
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false
      }
      // Category filter
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false
      }
      // Search term filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase()
        const matchesId = item.id.toLowerCase().includes(query)
        const matchesTitle = item.title.toLowerCase().includes(query)
        const matchesLocation = item.locationAddress?.toLowerCase().includes(query)
        const matchesWard = item.ward?.toLowerCase().includes(query)
        return matchesId || matchesTitle || matchesLocation || matchesWard
      }
      return true
    })
  }, [complaints, statusFilter, categoryFilter, searchTerm])

  const handleOpenDetails = (complaint) => {
    setSelectedComplaint(complaint)
    setDetailOpen(true)
  }

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="bg-[#0A0A0A] p-4 sm:p-5 rounded-2xl border border-[#1C1C1C] shadow-xs space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Status Tabs with counts */}
          <Tabs
            value={statusFilter}
            onValueChange={setStatusFilter}
            className="w-full md:w-auto"
          >
            <TabsList className="bg-[#121212] border border-[#222222] p-1 rounded-xl flex flex-wrap h-auto gap-1">
              <TabsTrigger value="all" className="text-xs px-2.5 py-1 text-[#A1A1AA] data-[state=active]:bg-[#1A1A1A] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] rounded-lg transition-all">
                {t("categories.all", "All")} ({counts.all})
              </TabsTrigger>
              <TabsTrigger value="Submitted" className="text-xs px-2.5 py-1 text-[#A1A1AA] data-[state=active]:bg-[#1A1A1A] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] rounded-lg transition-all">
                {tStatus("Submitted")} ({counts.Submitted})
              </TabsTrigger>
              <TabsTrigger value="Under Review" className="text-xs px-2.5 py-1 text-[#A1A1AA] data-[state=active]:bg-[#1A1A1A] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] rounded-lg transition-all">
                {tStatus("Under Review")} ({counts["Under Review"]})
              </TabsTrigger>
              <TabsTrigger value="In Progress" className="text-xs px-2.5 py-1 text-[#A1A1AA] data-[state=active]:bg-[#1A1A1A] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] rounded-lg transition-all">
                {tStatus("In Progress")} ({counts["In Progress"]})
              </TabsTrigger>
              <TabsTrigger value="Resolved" className="text-xs px-2.5 py-1 text-[#A1A1AA] data-[state=active]:bg-[#1A1A1A] data-[state=active]:text-[#F8FAFC] data-[state=active]:border data-[state=active]:border-[#282828] rounded-lg transition-all">
                {tStatus("Resolved")} ({counts.Resolved})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Search Input & Category Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#71717A]" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t("common.search", "Search by ID or street...")}
                className="h-8.5 pl-8 text-xs bg-[#111111] border-[#222222] hover:border-[#2E2E2E] focus-visible:border-[#0D9488] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-8.5 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488] focus:border-[#0D9488]"
            >
              <option value="all" className="bg-[#111111] text-[#F8FAFC]">{t("categories.all", "All Categories")}</option>
              {CITIZEN_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#111111] text-[#F8FAFC]">
                  {tCategory(cat)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Complaints List Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              onClick={() => handleOpenDetails(item)}
              className="group bg-[#0A0A0A] border border-[#1C1C1C] shadow-2xs hover:border-[#0D9488]/40 hover:bg-[#0E0E0E] transition-all cursor-pointer p-0 rounded-2xl"
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-[#1A1A1A]">
                  {/* ID & Category */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#2DD4BF] bg-[#0D2926] px-2.5 py-0.5 rounded-md border border-[#0D9488]/30">
                      {item.id}
                    </span>
                    <span className="text-xs font-medium text-[#A1A1AA] bg-[#141414] px-2 py-0.5 rounded-md border border-[#222222]">
                      {tCategory(item.category)}
                    </span>
                    <span className="text-xs text-[#52525B]">•</span>
                    <span className="text-xs text-[#71717A] flex items-center gap-1 font-mono">
                      <Calendar className="size-3 text-[#71717A]" />
                      {item.submittedDate}
                    </span>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <StatusBadge status={item.status} />
                  </div>
                </div>

                {/* Title & Description preview */}
                <div className="pt-2.5 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#2DD4BF] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Location & Metadata Footer */}
                <div className="mt-3 pt-3 border-t border-[#1A1A1A] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="size-3.5 text-[#71717A] shrink-0" />
                    <span className="truncate text-[#F8FAFC]">{item.locationAddress}</span>
                    <span className="text-[#71717A] hidden sm:inline font-mono">({tWard(item.ward)})</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 flex-wrap">
                    {item.status === "Resolved" && item.resolutionEvidence && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-[#0E2316] border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                        <ShieldCheck className="size-3" /> {t("citizen.verifiedOnSite", "Evidence Verified")}
                      </span>
                    )}

                    {item.aiRelatedComplaints && item.aiRelatedComplaints.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-full font-mono">
                        <Sparkles className="size-3 text-[#14B8A6]" /> {t("citizen.aiCorrelationTitle", "AI Ripple Match")}
                      </span>
                    )}

                    <span className="text-xs font-medium text-[#2DD4BF] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      {t("common.viewDetails", "View Details")}
                      <ChevronRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] p-8 text-center rounded-2xl">
          <div className="size-12 rounded-2xl bg-[#141414] border border-[#222222] flex items-center justify-center mx-auto mb-3 text-[#71717A]">
            <Inbox className="size-6" />
          </div>
          <h4 className="text-sm font-semibold text-[#F8FAFC]">{t("common.noRecordsFound", "No complaints found")}</h4>
          <p className="text-xs text-[#A1A1AA] mt-1 max-w-sm mx-auto">
            {searchTerm || statusFilter !== "all" || categoryFilter !== "all"
              ? t("common.tryAdjustingFilters", "No complaints match your active search or filter criteria. Try resetting filters.")
              : t("citizen.welcomeDesc", "You have not submitted any complaints yet. Report an issue to alert municipal crews.")}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            {(searchTerm || statusFilter !== "all" || categoryFilter !== "all") && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("")
                  setStatusFilter("all")
                  setCategoryFilter("all")
                }}
                className="text-xs border-[#222222] bg-[#141414] text-[#F8FAFC] hover:bg-[#1C1C1C] rounded-lg cursor-pointer"
              >
                {t("common.clearFilters", "Clear Filters")}
              </Button>
            )}
            {onOpenReportModal && (
              <Button
                size="sm"
                onClick={onOpenReportModal}
                className="text-xs bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1.5 rounded-lg shadow-xs cursor-pointer"
              >
                <Plus className="size-3.5" />
                <span>{t("citizen.logNewProblem", "Report a Problem")}</span>
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Detail Modal */}
      <ComplaintDetailModal
        complaint={selectedComplaint}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  )
}

