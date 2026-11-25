import { useState } from "react"
import {
  Network,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Layers,
  Zap,
  Building2,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"
import { useLanguage } from "@/context/LanguageContext"

export function CivicRippleWorkspace({
  complaint,
  onRelationshipReviewed,
}) {
  const { t, tCategory, tWard } = useLanguage()
  const [selectedLinkId, setSelectedLinkId] = useState(
    complaint.aiRelatedComplaints?.[0]?.id || null
  )
  const [reviewNote, setReviewNote] = useState("")
  const [feedbackMsg, setFeedbackMsg] = useState("")

  const links = complaint.aiRelatedComplaints || []
  const activeLink = links.find((l) => l.id === selectedLinkId) || links[0]

  const handleAction = (status) => {
    if (!activeLink) return
    if (onRelationshipReviewed) {
      onRelationshipReviewed(complaint.id, activeLink.id, status, reviewNote)
    }
    setFeedbackMsg(`Relationship marked as "${status.replace("_", " ")}"`)
    setReviewNote("")
    setTimeout(() => setFeedbackMsg(""), 3500)
  }

  if (links.length === 0) {
    return (
      <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs">
        <CardContent className="p-6 text-center text-[#71717A] text-xs">
          <Network className="size-8 mx-auto text-[#71717A] mb-2" />
          <h4 className="font-semibold text-[#F8FAFC]">{t("officer.noCorrelations", "No Co-Occurring Incidents Detected")}</h4>
          <p className="mt-1 text-[#A1A1AA] max-w-md mx-auto">
            {t("officer.noCorrelationsDesc", "CivicPulse AI has not detected high-relevance proximity clusters or infrastructure correlations for this complaint. It is currently categorized as an isolated ticket.")}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
      {/* Top Banner - 30-Second Clarity Header */}
      <div className="bg-[#080808] text-white p-4 sm:p-5 border-b border-[#1A1A1A]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                <Network className="size-3.5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                {t("officer.rippleWorkspaceTitle", "Civic Ripple Investigation Workspace")}
              </span>
              <span className="text-[10px] bg-[#141414] text-[#A1A1AA] border border-[#222222] px-2 py-0.5 rounded-full font-mono">
                {links.length} {t("officer.suggestedLinks", "Suggested Links")}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] tracking-tight">
              {t("routes.rippleTitle", "Cross-Incident Heuristic Correlation Analysis")}
            </h3>
          </div>

          <div className="text-[11px] text-[#2DD4BF] bg-[#0D2926] px-3 py-1.5 rounded-lg border border-[#0D9488]/30 shrink-0 font-medium font-mono">
            {t("officer.triageReviewRequired", "Officer Review Required")}
          </div>
        </div>

        {/* Legal & Governance Notice */}
        <div className="mt-3 p-3 rounded-xl bg-[#0A1615] border border-[#0D9488]/30 flex items-start gap-2.5 text-[11px] text-[#2DD4BF] leading-snug">
          <Sparkles className="size-3.5 text-[#14B8A6] shrink-0 mt-0.5" />
          <span>
            {t("officer.governanceGuardrail", "Governance Guardrail: Heuristic Link Scores evaluate proximity, time delta, infrastructure graph, and recurrence. They represent potential co-occurring relationships, NOT proof of causation. Official linkages require officer verification.")}
          </span>
        </div>
      </div>

      <CardContent className="p-4 sm:p-5 space-y-4 min-w-0 bg-[#0A0A0A]">
        {/* Link Selector Tabs if multiple */}
        {links.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#1A1A1A] min-w-0">
            <span className="text-xs font-semibold text-[#71717A] shrink-0">{t("officer.correlatedNodes", "Correlated Nodes:")}</span>
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => setSelectedLinkId(link.id)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all shrink-0 cursor-pointer ${
                  activeLink.id === link.id
                    ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/40 shadow-xs"
                    : "bg-[#141414] text-[#A1A1AA] border-[#222222] hover:bg-[#1A1A1A]"
                }`}
              >
                {link.id} • {link.sector}
              </button>
            ))}
          </div>
        )}

        {/* Visual Triad: Primary Anchor <-> Correlated Node + Heuristic Drivers */}
        {activeLink && (
          <div className="space-y-3.5 min-w-0">
            {/* 1. Comparison Row: Primary Complaint vs Correlated Target */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch min-w-0">
              {/* Primary Grievance Anchor */}
              <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-3.5 flex flex-col justify-between space-y-2.5 min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] bg-[#141414] border border-[#222222] px-1.5 py-0.5 rounded font-mono">
                      {t("officer.primaryGrievance", "Primary Grievance")}
                    </span>
                    <StatusBadge status={complaint.status} />
                  </div>
                  <h4 className="text-xs font-bold text-[#F8FAFC] line-clamp-2 break-words">
                    {complaint.title}
                  </h4>
                  <div className="mt-2 space-y-1 text-[11px] text-[#A1A1AA]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPin className="size-3 text-[#71717A] shrink-0" />
                      <span className="truncate text-[#F8FAFC]">{complaint.locationAddress}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium text-[#2DD4BF] min-w-0 font-mono">
                      <Building2 className="size-3 shrink-0" />
                      <span className="truncate">{tCategory(complaint.category)} • {tWard(complaint.ward)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1A1A1A] text-[10px] text-[#71717A] font-mono">
                  Ref: {complaint.id}
                </div>
              </div>

              {/* Correlated Target Node */}
              <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-3.5 flex flex-col justify-between space-y-2.5 min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#71717A] bg-[#141414] border border-[#222222] px-1.5 py-0.5 rounded font-mono">
                      {t("officer.correlatedGrievance", "Correlated Grievance")}
                    </span>
                    {/* Verification Status Badge */}
                    {activeLink.verificationStatus === "verified" ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0E2316] text-emerald-400 border border-emerald-500/30 flex items-center gap-1 shrink-0 font-mono">
                        <ShieldCheck className="size-3 text-emerald-400" />
                        {t("officer.confirmedLink", "Confirmed (Demo Scenario)")}
                      </span>
                    ) : activeLink.verificationStatus === "rejected" ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#200F0F] text-[#F87171] border border-[#EF4444]/30 flex items-center gap-1 shrink-0 font-mono">
                        <XCircle className="size-3 text-[#EF4444]" />
                        {t("officer.linkRejected", "Rejected")}
                      </span>
                    ) : activeLink.verificationStatus === "further_investigation" ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#251A0A] text-[#F59E0B] border border-[#F59E0B]/30 flex items-center gap-1 shrink-0 font-mono">
                        <HelpCircle className="size-3 text-[#F59E0B]" />
                        {t("officer.needsInspection", "Needs Insp.")}
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#141414] border border-[#222222] text-[#A1A1AA] shrink-0 font-mono">
                        {t("officer.unreviewedLink", "Unreviewed")}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xs font-bold text-[#F8FAFC] line-clamp-2 break-words">
                    {activeLink.title}
                  </h4>

                  <div className="mt-2 space-y-1 text-[11px] text-[#A1A1AA]">
                    <div className="font-medium text-[#2DD4BF] font-mono">
                      Sector: {tCategory(activeLink.sector)}
                    </div>
                    {activeLink.verificationNote && (
                      <div className="text-[10px] text-[#A1A1AA] bg-[#141414] p-2 rounded-lg border border-[#222222] mt-1 space-y-0.5">
                        <span className="text-[9px] uppercase font-mono text-[#F59E0B] block font-bold">
                          {t("officer.scenarioNarrative", "Hypothetical Scenario Narrative (Demo):")}
                        </span>
                        <p className="text-[11px] text-[#D4D4D8] leading-relaxed">
                          {activeLink.verificationNote.includes("acoustic sensor") || activeLink.verificationNote.includes("telemetry")
                            ? t(
                                "officer.hypotheticalNote",
                                "Simulated correlation modeling potential water main sub-base wash-out. Not attributed to a real officer, and no physical acoustic sensor confirmed it."
                              )
                            : activeLink.verificationNote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1A1A1A] text-[10px] text-[#71717A] font-mono">
                  Ref: {activeLink.id}
                </div>
              </div>
            </div>

            {/* 2. AI Heuristic Linkage Factors & Drivers */}
            <div className="rounded-xl border border-[#0D9488]/30 bg-[#0A1615] p-3.5 sm:p-4 space-y-3 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF] flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-[#14B8A6]" />
                  {t("officer.heuristicFactorsTitle", "Simulated Heuristic Linkage Factors")}
                </span>
                <span className="text-xs font-mono font-bold text-[#2DD4BF] bg-[#080808] px-2.5 py-0.5 rounded-full border border-[#0D9488]/30">
                  Score: {activeLink.heuristicScore || 85}/100
                </span>
              </div>

              {/* 3 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#2DD4BF] min-w-0">
                <div className="bg-[#080808]/80 p-2.5 rounded-lg border border-[#0D9488]/25">
                  <span className="font-medium text-[10px] block text-[#71717A] uppercase">{t("officer.metricProximity", "Proximity")}</span>
                  <span className="font-semibold text-xs font-mono text-[#F8FAFC]">{activeLink.proximity}</span>
                </div>
                <div className="bg-[#080808]/80 p-2.5 rounded-lg border border-[#0D9488]/25">
                  <span className="font-medium text-[10px] block text-[#71717A] uppercase">{t("officer.metricTime", "Time Correlation")}</span>
                  <span className="font-semibold text-xs font-mono text-[#F8FAFC]">{activeLink.timeDelta}</span>
                </div>
                <div className="bg-[#080808]/80 p-2.5 rounded-lg border border-[#0D9488]/25">
                  <span className="font-medium text-[10px] block text-[#71717A] uppercase">{t("officer.metricRecurrence", "Recurrence")}</span>
                  <span className="font-semibold text-xs font-mono text-[#F8FAFC]">{activeLink.recurrence}</span>
                </div>
              </div>

              {/* Underlying Failure Hypothesis */}
              <div className="pt-2 border-t border-[#0D9488]/25 text-[11px] text-[#A1A1AA] leading-snug">
                <span className="font-bold text-[#2DD4BF] block mb-0.5">{t("officer.hypothesisTitle", "Simulated Failure Hypothesis:")}</span>
                <p className="break-words text-[#F8FAFC]">{activeLink.categoryLink}</p>
              </div>

              {/* Wider Civic Impact */}
              {activeLink.widerImpact && (
                <div className="text-[11px] text-[#F87171] bg-[#200F0F]/80 p-2.5 rounded-lg border border-[#EF4444]/30 leading-snug">
                  <strong className="block text-[#F87171] font-semibold mb-0.5">{t("officer.widerImpactTitle", "Potential Wider Civic Impact:")}</strong>
                  <p className="break-words text-[#FCA5A5]">{activeLink.widerImpact}</p>
                </div>
              )}
            </div>

            {/* 3. Officer Adjudication Controls */}
            <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-3.5 sm:p-4 space-y-3 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div>
                  <h5 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
                    {t("officer.adjudicationTitle", "Officer Relationship Adjudication")}
                  </h5>
                  <p className="text-[11px] text-[#A1A1AA]">
                    {t("officer.adjudicationDesc", "Confirm whether these complaints should be merged into a coordinated dispatch.")}
                  </p>
                </div>
                {feedbackMsg && (
                  <span className="text-xs font-medium text-emerald-400 bg-[#0E2316] border border-emerald-500/30 px-2.5 py-1 rounded-lg shrink-0 font-mono">
                    {feedbackMsg}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0">
                <input
                  type="text"
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder={t("officer.adjudicationPlaceholder", "Optional officer justification note...")}
                  className="flex-1 min-w-0 h-8.5 px-3 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] placeholder:text-[#52525B] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                />

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <Button
                    size="sm"
                    type="button"
                    onClick={() => handleAction("verified")}
                    className="text-xs h-8.5 bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1 px-3 border border-[#0D9488]/40 rounded-lg cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="size-3.5" />
                    <span>{t("officer.btnConfirmLink", "Confirm Link (Demo)")}</span>
                  </Button>

                  <Button
                    size="sm"
                    type="button"
                    onClick={() => handleAction("further_investigation")}
                    variant="outline"
                    className="text-xs h-8.5 border-[#F59E0B]/30 bg-[#251A0A]/70 text-[#F59E0B] hover:bg-[#251A0A] gap-1 px-3 rounded-lg cursor-pointer transition-colors"
                  >
                    <HelpCircle className="size-3.5" />
                    <span>{t("officer.btnFlagInspection", "Flag Inspection")}</span>
                  </Button>

                  <Button
                    size="sm"
                    type="button"
                    onClick={() => handleAction("rejected")}
                    variant="outline"
                    className="text-xs h-8.5 border-[#222222] bg-[#141414] text-[#A1A1AA] hover:bg-[#1C1C1C] hover:text-[#F87171] gap-1 px-3 rounded-lg cursor-pointer transition-colors"
                  >
                    <XCircle className="size-3.5" />
                    <span>{t("officer.btnRejectLink", "Reject")}</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

