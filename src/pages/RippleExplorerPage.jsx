import { useState, useEffect } from "react"
import {
  Droplets,
  Bus,
  Shield,
  Network,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Eye,
  GitBranch,
  Layers,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  Activity,
  ChevronRight
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CivicRipplePanel } from "@/components/dashboard/CivicRipplePanel"
import { useLanguage } from "@/context/LanguageContext"
import {
  getCitizenComplaints,
  updateAiRelationship,
  subscribeToDataChanges
} from "@/data/citizenData"

export function RippleExplorerPage() {
  const { t, language } = useLanguage()
  const [complaints, setComplaints] = useState(() => getCitizenComplaints())
  const [selectedIncidentId] = useState("CP-CIT-2026-9042")
  const [activeFilter, setActiveFilter] = useState("all") // all, verified, unverified, dismissed

  useEffect(() => {
    const unsub = subscribeToDataChanges(() => {
      setComplaints(getCitizenComplaints())
    })
    return () => unsub()
  }, [])

  // Find root complaint or fallback to first complaint with ai relationships
  const rootComplaint =
    complaints.find((c) => c.id === selectedIncidentId) ||
    complaints.find((c) => (c.aiRelatedComplaints || []).length > 0) ||
    complaints[0]

  const relatedLinks = rootComplaint?.aiRelatedComplaints || []

  const filteredLinks = relatedLinks.filter((link) => {
    if (activeFilter === "all") return true
    if (activeFilter === "verified") return link.verificationStatus === "verified"
    if (activeFilter === "unverified") return link.verificationStatus === "further_investigation"
    if (activeFilter === "dismissed") return link.verificationStatus === "rejected"
    return true
  })

  const handleVerify = (linkId) => {
    updateAiRelationship(rootComplaint.id, linkId, "verified", "Simulated scenario review: Link confirmed for multi-department training model.")
  }

  const handleDismiss = (linkId) => {
    updateAiRelationship(rootComplaint.id, linkId, "rejected", "Simulated scenario review: Link dismissed in demo model.")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A]/90 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1C1C1C] shadow-xs">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              <Network className="size-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
              {t("ripple.explorerSystemicBadge", "Systemic Intelligence")}
            </span>
            <span className="text-[10px] font-medium text-[#71717A] bg-[#121212] border border-[#1F1F1F] px-2 py-0.5 rounded-md font-mono">
              {t("brand.mockBadge", "Mock Simulation Data")}
            </span>
            <span className="text-[10px] font-mono text-[#FBBF24] bg-[#251A0A]/70 border border-[#F59E0B]/25 px-2 py-0.5 rounded-md">
              Cascade Engine v4.2
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-1">
            {t("ripple.explorerTitle", "Civic Ripple Explorer")}
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-3xl leading-relaxed">
            {t(
              "ripple.explorerDesc",
              "Analyzing multi-agency cascade effects: discover how localized incidents trigger secondary failures across city departments."
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-3.5 py-1.5 rounded-xl font-mono">
            {t("ripple.clusterRadius", "Cluster Radius: 1.5 km")}
          </span>
        </div>
      </div>

      {/* Signature Incident Topology & Connected Cascade Engine */}
      <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
        <CardHeader className="p-5 sm:p-6 border-b border-[#1A1A1A] bg-[#080808]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <GitBranch className="size-4 text-[#2DD4BF]" />
                <CardTitle className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                  {language === "hi"
                    ? "घटना टोपोलॉजी एवं कनेक्टेड कैस्केड ग्राफ"
                    : "Incident Topology & Connected Cascade Graph"}
                </CardTitle>
              </div>
              <p className="text-xs text-[#A1A1AA]">
                {language === "hi"
                  ? "दर्ज नगर निगम रिकॉर्ड और एआई-सुझाए गए सहसंबंधों के बीच स्पष्ट भेद प्रदर्शित करता है।"
                  : "Explicitly distinguishes logged municipal records from AI predictive heuristic linkages."}
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1 bg-[#111111] p-1 rounded-xl border border-[#222222] self-start lg:self-auto text-xs">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  activeFilter === "all"
                    ? "bg-[#1A1A1A] text-[#F8FAFC] border border-[#282828] shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {language === "hi" ? "सभी नोड्स" : "All Nodes"} ({relatedLinks.length})
              </button>
              <button
                onClick={() => setActiveFilter("verified")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  activeFilter === "verified"
                    ? "bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {t("ripple.filterConfirmed", "Confirmed (Demo)")}
              </button>
              <button
                onClick={() => setActiveFilter("unverified")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  activeFilter === "unverified"
                    ? "bg-[#251A0A] text-[#FBBF24] border border-[#F59E0B]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {t("ripple.filterUnreviewed", "Hypothesis (Unreviewed)")}
              </button>
              <button
                onClick={() => setActiveFilter("dismissed")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  activeFilter === "dismissed"
                    ? "bg-[#200F0F] text-[#F87171] border border-[#EF4444]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {t("ripple.filterDismissed", "Dismissed (Demo)")}
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6 bg-[#0A0A0A]">
          {/* Topology Canvas Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Primary Origin Node (Logged Incident Record) */}
            <div className="lg:col-span-4 bg-[#0A1615] p-5 rounded-2xl border border-[#0D9488]/35 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2DD4BF] bg-[#0D2926] px-2.5 py-1 rounded-md border border-[#0D9488]/30 font-mono">
                  {t("ripple.rootRecord", "Primary Incident Record (Demo Scenario)")}
                </span>
                <span className="text-xs font-mono font-semibold text-[#71717A]">
                  {rootComplaint.id}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#F8FAFC] leading-snug">
                  {rootComplaint.title}
                </h4>
                <div className="flex items-center gap-2 mt-2 text-xs text-[#A1A1AA]">
                  <MapPin className="size-3.5 text-[#2DD4BF] shrink-0" />
                  <span className="truncate">{rootComplaint.locationAddress}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#080808] border border-[#1A1A1A] space-y-2 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "विभाग" : "Department"}</span>
                  <span className="text-[#F8FAFC] font-medium">{rootComplaint.assignedDepartment}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "प्राथमिकता" : "Priority"}</span>
                  <span className="text-[#F87171] font-semibold font-mono">{rootComplaint.priority}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "फील्ड जांच" : "Field Inspection"}</span>
                  <span className="text-emerald-400 font-medium font-mono">
                    {rootComplaint.fieldInspectionRequired ? "Required" : "Optional"}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-[#A1A1AA] bg-[#080808] p-3 rounded-xl border border-[#1C1C1C] flex items-start gap-2">
                <Sparkles className="size-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>
                  {t(
                    "ripple.simulatedHypothesisNotice",
                    "Simulated Heuristic Hypothesis: Algorithmic correlation modeling potential sub-surface pipe erosion (Demo Scenario)."
                  )}
                </span>
              </div>
            </div>

            {/* Cascade Branching Connectors & Secondary Correlated Nodes */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#71717A] px-1">
                <div className="flex items-center gap-2">
                  <Layers className="size-3.5 text-[#2DD4BF]" />
                  <span className="uppercase font-semibold tracking-wider font-mono">
                    {t("ripple.heuristicSecondaryLinks", "Heuristic Secondary Hypotheses")}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {filteredLinks.length} {language === "hi" ? "लिंक्स" : "correlated"}
                </span>
              </div>

              {filteredLinks.length === 0 ? (
                <div className="p-8 text-center bg-[#0C0C0C] rounded-2xl border border-[#1C1C1C] text-[#71717A] text-xs">
                  {language === "hi"
                    ? "इस फ़िल्टर के लिए कोई लिंक नहीं मिला।"
                    : "No correlated incident links match the selected filter."}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLinks.map((link) => {
                    const isVerified = link.verificationStatus === "verified"
                    const isDismissed = link.verificationStatus === "rejected"
                    const isPending = !isVerified && !isDismissed

                    return (
                      <div
                        key={link.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isVerified
                            ? "bg-[#0A1615] border-[#0D9488]/40"
                            : isDismissed
                            ? "bg-[#200F0F] border-[#EF4444]/25 opacity-75"
                            : "bg-[#0C0C0C] border-[#1C1C1C] hover:border-[#282828]"
                          }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-mono text-[#71717A] bg-[#141414] px-2 py-0.5 rounded border border-[#222222]">
                                {link.id}
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2DD4BF] bg-[#0D2926] px-2 py-0.5 rounded border border-[#0D9488]/30 font-mono">
                                {link.sector}
                              </span>
                              {isVerified && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-[#0E2316] px-2 py-0.5 rounded border border-emerald-500/40 font-mono">
                                  <CheckCircle2 className="size-3" />
                                  {t("ripple.confirmedLink", "Confirmed Correlation (Demo Scenario)")}
                                </span>
                              )}
                              {isPending && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FBBF24] bg-[#251A0A] px-2 py-0.5 rounded border border-[#F59E0B]/30 font-mono">
                                  <HelpCircle className="size-3" />
                                  {t("ripple.unreviewedHypothesis", "Simulated Heuristic Link (Unreviewed)")}
                                </span>
                              )}
                              {isDismissed && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#F87171] bg-[#200F0F] px-2 py-0.5 rounded border border-[#EF4444]/30 font-mono">
                                  <AlertTriangle className="size-3" />
                                  {t("ripple.dismissedLink", "Dismissed Correlation (Demo)")}
                                </span>
                              )}
                            </div>

                            <h5 className="text-sm font-semibold text-[#F8FAFC]">
                              {link.title}
                            </h5>

                            <p className="text-xs text-[#A1A1AA] leading-relaxed">
                              <span className="text-[#71717A] font-medium">
                                {language === "hi" ? "संभावित तंत्र: " : "Hypothesis: "}
                              </span>
                              {link.categoryLink}
                            </p>

                            <div className="flex items-center gap-4 text-[11px] text-[#71717A] pt-1 flex-wrap">
                              <span>
                                <span className="text-[#A1A1AA] font-mono font-medium">{link.proximity}</span>
                              </span>
                              <span>•</span>
                              <span>
                                <span className="text-[#A1A1AA] font-mono font-medium">{link.timeDelta}</span>
                              </span>
                              <span>•</span>
                              <span>
                                <span className="text-[#A1A1AA] font-mono font-medium">{link.recurrence}</span>
                              </span>
                            </div>

                            {link.verificationNote && (
                              <div className="text-[11px] text-[#A1A1AA] bg-[#080808] p-2.5 rounded-lg border border-[#1A1A1A] mt-2 space-y-1">
                                <span className="text-[10px] font-mono text-[#F59E0B] font-semibold flex items-center gap-1">
                                  <Sparkles className="size-3 text-[#F59E0B]" />
                                  {t("ripple.hypotheticalScenarioLabel", "Hypothetical Scenario Narrative (Demo):")}
                                </span>
                                <p className="text-[#D4D4D8] leading-relaxed">
                                  {link.verificationNote.includes("acoustic sensor") || link.verificationNote.includes("telemetry")
                                    ? t(
                                        "ripple.hypotheticalPotholeNarrative",
                                        "Simulated scenario: Hypothetical modeling correlating sub-surface water leakage with asphalt subsidence. Not attributed to a real officer, and no physical acoustic sensor confirmed it."
                                      )
                                    : link.verificationNote}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Confidence & Actions */}
                          <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#1A1A1A]">
                            <div className="text-right">
                              <span className="text-[10px] uppercase text-[#71717A] font-semibold block font-mono">
                                {t("ripple.correlationScore", "Simulated Correlation")}
                              </span>
                              <span className="text-sm font-mono font-bold text-[#2DD4BF]">
                                {link.heuristicScore}%
                              </span>
                            </div>

                            {/* Verification toggles */}
                            <div className="flex items-center gap-1.5">
                              {!isVerified && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleVerify(link.id)}
                                  className="h-7 text-[11px] bg-[#0D2926] hover:bg-[#0F766E] text-[#2DD4BF] hover:text-white border-[#0D9488]/40 px-2.5 rounded-md cursor-pointer transition-colors"
                                >
                                  {t("officer.btnConfirmLink", "Confirm Link (Demo)")}
                                </Button>
                              )}
                              {!isDismissed && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDismiss(link.id)}
                                  className="h-7 text-[11px] bg-[#141414] hover:bg-[#200F0F] text-[#A1A1AA] hover:text-[#F87171] border-[#222222] hover:border-[#EF4444]/30 px-2.5 rounded-md cursor-pointer transition-colors"
                                >
                                  {t("officer.btnDismissLink", "Dismiss (Demo)")}
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Feature Visualization: Stage Containment Banner */}
      <CivicRipplePanel />

      {/* Cascade Matrix Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs hover:border-[#282828] transition-colors overflow-hidden">
          <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                <Droplets className="size-3.5" />
              </span>
              <span>{t("ripple.infraLayerTitle", "Infrastructure Layer")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2 text-xs text-[#A1A1AA] bg-[#0A0A0A]">
            <p className="leading-relaxed">
              {t("ripple.infraLayerDesc", "Monitors primary municipal lifelines: water pressure, sewer lines, and storm drains.")}
            </p>
            <div className="pt-2 border-t border-[#1A1A1A] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.activeCorrelatedNodes", "Active Correlated Nodes:")}</span>
              <span className="text-[#2DD4BF] font-bold">{t("ripple.complaintsCount", "14 Complaints")}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs hover:border-[#282828] transition-colors overflow-hidden">
          <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <span className="p-1 rounded-md bg-[#251A0A] text-[#F59E0B] border border-[#F59E0B]/30">
                <Bus className="size-3.5" />
              </span>
              <span>{t("ripple.mobilityTransitTitle", "Mobility & Transit")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2 text-xs text-[#A1A1AA] bg-[#0A0A0A]">
            <p className="leading-relaxed">
              {t("ripple.mobilityTransitDesc", "Predicts arterial speed reductions, bus line blockages, and traffic light compensation.")}
            </p>
            <div className="pt-2 border-t border-[#1A1A1A] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.detourTimeAverted", "Detour Time Averted:")}</span>
              <span className="text-[#FBBF24] font-bold">{t("ripple.hoursSaved", "4.5 Hours")}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs hover:border-[#282828] transition-colors overflow-hidden">
          <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                <Shield className="size-3.5" />
              </span>
              <span>{t("ripple.safetyShieldTitle", "Public Safety Shield")}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 space-y-2 text-xs text-[#A1A1AA] bg-[#0A0A0A]">
            <p className="leading-relaxed">
              {t("ripple.safetyShieldDesc", "Guarantees auxiliary utility buffers for hospitals, emergency clinics, and fire response routes.")}
            </p>
            <div className="pt-2 border-t border-[#1A1A1A] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.safetyContinuity", "Safety Continuity:")}</span>
              <span className="text-emerald-400 font-bold">{t("ripple.protected100", "100% Protected")}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
