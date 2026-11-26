import { useState, useMemo } from "react"
import {
  Search,
  ArrowUpDown,
  Network,
  Truck,
  Building2,
  Calendar,
  MapPin,
  ExternalLink,
  ShieldAlert,
  SlidersHorizontal,
  ChevronRight,
  Inbox,
  Sparkles,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"
import {
  CITIZEN_CATEGORIES,
  CITIZEN_SEVERITIES,
  CITIZEN_STATUSES,
} from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

const SEVERITY_WEIGHT = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
}

export function InvestigationQueue({ complaints = [], onSelectComplaint }) {
  const { t, tStatus, tPriority, tCategory, tWard, tDepartment } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortBy, setSortBy] = useState("priority-desc")

  // Filter and sort complaints
  const filteredAndSorted = useMemo(() => {
    let result = complaints.filter((item) => {
      // Status
      if (statusFilter !== "all" && item.status !== statusFilter) return false
      // Severity
      if (severityFilter !== "all" && item.priority !== severityFilter) return false
      // Category
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false

      // Search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase()
        const matchesId = item.id.toLowerCase().includes(query)
        const matchesTitle = item.title.toLowerCase().includes(query)
        const matchesCategory = item.category?.toLowerCase().includes(query)
        const matchesWard = item.ward?.toLowerCase().includes(query)
        const matchesLocation = item.locationAddress?.toLowerCase().includes(query)
        return matchesId || matchesTitle || matchesCategory || matchesWard || matchesLocation
      }

      return true
    })

    // Sort
    return result.sort((a, b) => {
      if (sortBy === "priority-desc") {
        const weightA = SEVERITY_WEIGHT[a.priority] || 1
        const weightB = SEVERITY_WEIGHT[b.priority] || 1
        return weightB - weightA
      }
      if (sortBy === "date-desc") {
        return b.id.localeCompare(a.id) // newer IDs have larger numbers
      }
      if (sortBy === "date-asc") {
        return a.id.localeCompare(b.id)
      }
      return 0
    })
  }, [complaints, statusFilter, severityFilter, categoryFilter, searchTerm, sortBy])

  return (
    <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
      {/* Header and Filter Controls */}
      <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] bg-[#080808]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                <ShieldAlert className="size-3.5" />
              </span>
              <CardTitle className="text-base font-semibold text-[#F8FAFC] tracking-tight">
                {t("officer.queueTitle", "Municipal Investigation Queue")}
              </CardTitle>
              <span className="text-xs font-mono font-bold bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 px-2 py-0.5 rounded-full">
                {filteredAndSorted.length} {t("officer.activeTicketsCount", "in Queue")}
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              {t("officer.queueSubtitle", "Filter by severity, evaluate correlated failure telemetry, and dispatch field engineering teams.")}
            </p>
          </div>

          {/* Quick Clear */}
          {(searchTerm || statusFilter !== "all" || severityFilter !== "all" || categoryFilter !== "all") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm("")
                setStatusFilter("all")
                setSeverityFilter("all")
                setCategoryFilter("all")
              }}
              className="text-xs h-8 border-[#222222] bg-[#141414] text-[#F8FAFC] hover:bg-[#1C1C1C] rounded-lg cursor-pointer"
            >
              {t("common.clearFilters", "Reset Filters")}
            </Button>
          )}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-3 border-t border-[#1A1A1A]">
          {/* Keyword Search */}
          <div className="relative lg:col-span-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#71717A]" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("common.searchPlaceholder", "Search by ID, keyword, street, ward...")}
              className="h-8.5 pl-8 text-xs bg-[#111111] border-[#222222] hover:border-[#2E2E2E] focus-visible:border-[#0D9488] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8.5 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
          >
            <option value="all" className="bg-[#111111] text-[#F8FAFC]">{t("common.allStatuses", "All Statuses")}</option>
            {CITIZEN_STATUSES.map((st) => (
              <option key={st} value={st} className="bg-[#111111] text-[#F8FAFC]">
                {tStatus(st)}
              </option>
            ))}
          </select>

          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="h-8.5 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
          >
            <option value="all" className="bg-[#111111] text-[#F8FAFC]">{t("common.allSeverities", "All Severities")}</option>
            {CITIZEN_SEVERITIES.map((sev) => (
              <option key={sev} value={sev} className="bg-[#111111] text-[#F8FAFC]">
                {tPriority(sev)}
              </option>
            ))}
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-8.5 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
          >
            <option value="priority-desc" className="bg-[#111111] text-[#F8FAFC]">{t("common.priorityDesc", "Sort: Priority (Critical First)")}</option>
            <option value="date-desc" className="bg-[#111111] text-[#F8FAFC]">{t("common.dateDesc", "Sort: Date (Newest First)")}</option>
            <option value="date-asc" className="bg-[#111111] text-[#F8FAFC]">{t("common.dateAsc", "Sort: Date (Oldest First)")}</option>
          </select>
        </div>
      </CardHeader>

      {/* Queue Table */}
      <CardContent className="p-0">
        {filteredAndSorted.length > 0 ? (
          <>
            {/* ─── Mobile Cards View (Responsive for viewports < md / up to 640px) ─── */}
            <div className="block md:hidden p-3.5 space-y-3 bg-[#080808]">
              {filteredAndSorted.map((item) => {
                const rippleCount = item.aiRelatedComplaints?.length || 0
                return (
                  <div
                    key={`mobile-${item.id}`}
                    className="bg-[#0C0C0C] border border-[#1C1C1C] rounded-xl p-4 space-y-3 hover:border-[#282828] transition-all shadow-xs"
                  >
                    {/* Header: ID + Status + Severity Badges */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-md">
                          {item.id}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <StatusBadge status={item.priority || "Medium"} />
                    </div>

                    {/* Complaint Title & Category */}
                    <div>
                      <h4 className="text-sm font-semibold text-[#F8FAFC] leading-snug break-words">
                        {item.title}
                      </h4>
                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-medium text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded inline-block">
                          {tCategory(item.category)}
                        </span>
                        {rippleCount > 0 ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-full font-mono">
                            <Network className="size-3 text-[#14B8A6]" />
                            {rippleCount} {rippleCount === 1 ? t("officer.suggestedLinks", "Link") : t("officer.suggestedLinks", "Links")}
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#71717A] bg-[#141414] border border-[#222222] px-2 py-0.5 rounded-full font-mono">
                            {t("officer.noCorrelations", "Isolated")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Location & Ward */}
                    <div className="pt-2.5 border-t border-[#1A1A1A] text-xs text-[#A1A1AA] space-y-1">
                      {item.locationAddress && (
                        <div className="flex items-start gap-1.5 break-words">
                          <MapPin className="size-3.5 text-[#71717A] shrink-0 mt-0.5" />
                          <span className="text-[#F8FAFC] font-medium leading-normal">{item.locationAddress}</span>
                        </div>
                      )}
                      <div className="text-[11px] text-[#71717A] pl-5 font-mono">
                        {tWard(item.ward)}
                      </div>
                    </div>

                    {/* Assigned Department */}
                    <div className="pt-2.5 border-t border-[#1A1A1A] flex items-start gap-2">
                      <Building2 className="size-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] uppercase font-semibold text-[#71717A] block">
                          {t("officer.colDepartment", "Assigned Unit")}
                        </span>
                        <span className="text-xs font-medium text-[#F8FAFC] leading-normal break-words block mt-0.5">
                          {item.assignedDepartment ? tDepartment(item.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")}
                        </span>
                      </div>
                    </div>

                    {/* Inspection Warning Banner (if applicable) */}
                    {item.fieldInspectionRequired && (
                      <div className="p-2.5 rounded-lg bg-[#251A0A]/70 border border-[#F59E0B]/25 flex items-center gap-2 text-xs text-[#FBBF24]">
                        <Truck className="size-4 shrink-0 text-[#F59E0B]" />
                        <span className="font-semibold leading-snug">
                          {t("officer.dispatchFieldCrew", "Field Crew Deployment Required")}
                        </span>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="pt-2.5 border-t border-[#1A1A1A] flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => onSelectComplaint(item, "ai")}
                        className="flex-1 h-9 rounded-lg bg-[#0D2926] hover:bg-[#0D9488] text-[#2DD4BF] hover:text-white border border-[#0D9488]/40 text-xs font-semibold gap-1.5 inline-flex items-center justify-center transition-all shadow-xs cursor-pointer"
                      >
                        <Sparkles className="size-3 text-[#2DD4BF]" />
                        <span>{t("officer.btnAnalyseComplaint", "Analyse")}</span>
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => onSelectComplaint(item, "investigate")}
                        className="flex-1 h-9 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-1.5 inline-flex items-center justify-center transition-all shadow-xs cursor-pointer"
                      >
                        <span>{t("officer.btnStartInvestigation", "Investigate")}</span>
                        <ChevronRight className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* ─── Desktop & Tablet Table View (Preserved for md: and up) ─── */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[800px]">
                <thead className="bg-[#070707] border-b border-[#1A1A1A] text-[#71717A] select-none">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold w-28">{t("officer.colRef", "Ticket ID")}</th>
                    <th className="py-2.5 px-4 font-semibold min-w-56">{t("officer.colRef", "Title & Category")}</th>
                    <th className="py-2.5 px-4 font-semibold min-w-40">{t("officer.colLocation", "Location / Ward")}</th>
                    <th className="py-2.5 px-4 font-semibold w-24">{t("officer.colSeverity", "Severity")}</th>
                    <th className="py-2.5 px-4 font-semibold w-28">{t("officer.colStatus", "Status")}</th>
                    <th className="py-2.5 px-4 font-semibold min-w-44">{t("officer.colDepartment", "Assigned Unit")}</th>
                    <th className="py-2.5 px-4 font-semibold w-28">{t("officer.suggestedLinks", "AI Ripple Links")}</th>
                    <th className="py-2.5 px-4 text-right font-semibold w-28">{t("officer.colActions", "Action")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#161616]">
                  {filteredAndSorted.map((item) => {
                    const rippleCount = item.aiRelatedComplaints?.length || 0
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#101010] transition-colors group"
                      >
                        {/* Reference ID */}
                        <td className="py-3 px-4 font-mono font-bold text-[#2DD4BF] whitespace-nowrap">
                          {item.id}
                        </td>

                        {/* Title & Category */}
                        <td className="py-3 px-4">
                          <div className="font-semibold text-[#F8FAFC] line-clamp-1 group-hover:text-[#2DD4BF] transition-colors">
                            {item.title}
                          </div>
                          <span className="text-[10px] font-medium text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded mt-0.5 inline-block">
                            {tCategory(item.category)}
                          </span>
                        </td>

                        {/* Ward & Address */}
                        <td className="py-3 px-4 text-[#A1A1AA]">
                          <div className="truncate max-w-48 font-medium text-[#F8FAFC]">{item.locationAddress}</div>
                          <div className="text-[10px] text-[#71717A] font-mono">{tWard(item.ward)}</div>
                        </td>

                        {/* Severity */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <StatusBadge status={item.priority || "Medium"} />
                        </td>

                        {/* Status */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <StatusBadge status={item.status} />
                        </td>

                        {/* Department */}
                        <td className="py-3 px-4 text-[#A1A1AA] min-w-44">
                          <span className="text-[11.5px] font-medium text-[#F8FAFC] leading-snug block break-words">
                            {item.assignedDepartment ? tDepartment(item.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")}
                          </span>
                          {item.fieldInspectionRequired && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#F59E0B] font-semibold bg-[#251A0A]/70 border border-[#F59E0B]/25 px-1.5 py-0.5 rounded mt-1">
                              <Truck className="size-2.5" /> {t("officer.dispatchFieldCrew", "Field Crew")}
                            </span>
                          )}
                        </td>

                        {/* AI Ripple Links */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          {rippleCount > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-2 py-0.5 rounded-full font-mono">
                              <Network className="size-3 text-[#14B8A6]" />
                              {rippleCount} {rippleCount === 1 ? t("officer.suggestedLinks", "Link") : t("officer.suggestedLinks", "Links")}
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#71717A] font-mono">{t("officer.noCorrelations", "Isolated")}</span>
                          )}
                        </td>

                        {/* Action Buttons */}
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <Button
                              size="sm"
                              onClick={() => onSelectComplaint(item, "ai")}
                              className="text-[11px] h-7 px-2.5 bg-[#0D2926] hover:bg-[#0D9488] text-[#2DD4BF] hover:text-white border border-[#0D9488]/30 gap-1 rounded-lg cursor-pointer transition-colors"
                              title="Run Live AI Complaint Analysis"
                            >
                              <Sparkles className="size-3 text-[#2DD4BF]" />
                              <span>{t("officer.btnAnalyseComplaint", "Analyse")}</span>
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => onSelectComplaint(item, "investigate")}
                              className="text-xs h-7 px-3 border border-[#222222] bg-[#141414] hover:bg-[#1C1C1C] text-[#F8FAFC] gap-1 rounded-lg cursor-pointer transition-colors"
                            >
                              <span>{t("officer.btnStartInvestigation", "Investigate")}</span>
                              <ChevronRight className="size-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-[#71717A]">
            <Inbox className="size-8 mx-auto text-[#71717A] mb-2" />
            <h4 className="text-xs font-semibold text-[#F8FAFC]">{t("common.noRecordsFound", "No complaints match queue filters")}</h4>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">
              {t("common.tryAdjustingFilters", "Adjust your status, severity, or search query to view active records.")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

