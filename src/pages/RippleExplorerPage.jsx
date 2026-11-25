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
    updateAiRelationship(rootComplaint.id, linkId, "verified", "Confirmed by multi-agency telemetry inspection.")
  }

  const handleDismiss = (linkId) => {
    updateAiRelationship(rootComplaint.id, linkId, "rejected", "Dismissed after hydraulic cross-zone verification.")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] p-5 sm:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40">
              <Network className="size-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              {t("ripple.explorerSystemicBadge", "Systemic Intelligence")}
            </span>
            <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#292929] px-2 py-0.5 rounded-full">
              {t("brand.mockBadge", "Mock Simulation Data")}
            </span>
            <span className="text-[10px] font-mono text-[#FBBF24] bg-[#1F1608] border border-[#F59E0B]/30 px-2 py-0.5 rounded-full">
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
          <span className="text-xs text-[#A1A1AA] bg-[#0E0E0E] border border-[#222222] px-3.5 py-2 rounded-xl font-mono">
            {t("ripple.clusterRadius", "Cluster Radius: 1.5 km")}
          </span>
        </div>
      </div>

      {/* Signature Incident Topology & Connected Cascade Engine */}
      <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs overflow-hidden">
        <CardHeader className="p-5 sm:p-6 border-b border-[#222222] bg-[#080808]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <GitBranch className="size-4 text-[#14B8A6]" />
                <CardTitle className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                  {language === "hi"
                    ? "घटना टोपोलॉजी एवं कनेक्टेड कैस्केड ग्राफ"
                    : "Incident Topology & Connected Cascade Graph"}
                </CardTitle>
              </div>
              <p className="text-xs text-[#A1A1AA]">
                {language === "hi"
                  ? "जमीनी डेटा और एआई-सुझाए गए सहसंबंधों के बीच स्पष्ट भेद प्रदर्शित करता है।"
                  : "Explicitly distinguishes verified ground-truth telemetry from AI predictive heuristic linkages."}
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-[#0E0E0E] p-1 rounded-xl border border-[#222222] self-start lg:self-auto text-xs">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeFilter === "all"
                    ? "bg-[#141414] text-[#F8FAFC] border border-[#292929] shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {language === "hi" ? "सभी नोड्स" : "All Nodes"} ({relatedLinks.length})
              </button>
              <button
                onClick={() => setActiveFilter("verified")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeFilter === "verified"
                    ? "bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {language === "hi" ? "सत्यापित" : "Verified"}
              </button>
              <button
                onClick={() => setActiveFilter("unverified")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeFilter === "unverified"
                    ? "bg-[#1F1608] text-[#FBBF24] border border-[#F59E0B]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {language === "hi" ? "एआई सुझाव" : "AI Suggested"}
              </button>
              <button
                onClick={() => setActiveFilter("dismissed")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeFilter === "dismissed"
                    ? "bg-[#1C1314] text-[#F87171] border border-[#EF4444]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                {language === "hi" ? "खारिज" : "Dismissed"}
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6">
          {/* Topology Canvas Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Primary Origin Node (Observed Ground Truth) */}
            <div className="lg:col-span-4 bg-[#0E0E0E] p-4 sm:p-5 rounded-2xl border-2 border-[#0D9488]/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2DD4BF] bg-[#0D2926] px-2.5 py-1 rounded-md border border-[#0D9488]/30">
                  {language === "hi" ? "प्राथमिक आधार डेटा (सत्यापित)" : "Observed Ground Data"}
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
                  <MapPin className="size-3.5 text-[#14B8A6] shrink-0" />
                  <span className="truncate">{rootComplaint.locationAddress}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#080808] border border-[#222222] space-y-2 text-xs">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "विभाग" : "Department"}</span>
                  <span className="text-[#F8FAFC] font-medium">{rootComplaint.assignedDepartment}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "प्राथमिकता" : "Priority"}</span>
                  <span className="text-[#EF4444] font-semibold">{rootComplaint.priority}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-[#71717A]">{language === "hi" ? "फील्ड जांच" : "Field Inspection"}</span>
                  <span className="text-[#22C55E] font-medium">
                    {rootComplaint.fieldInspectionRequired ? "Required" : "Optional"}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-[#A1A1AA] bg-[#0A1615] p-3 rounded-xl border border-[#0D9488]/20 flex items-start gap-2">
                <Activity className="size-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>
                  {language === "hi"
                    ? "ध्वनिक सेंसर एवं हाइड्रोलिक टेलीमेट्री ने प्राथमिक रिसाव की पुष्टि की है।"
                    : "Acoustic telemetry sensor telemetry confirmed primary pipeline pressure delta."}
                </span>
              </div>
            </div>

            {/* Cascade Branching Connectors & Secondary Correlated Nodes */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#71717A] px-1">
                <div className="flex items-center gap-2">
                  <Layers className="size-3.5 text-[#14B8A6]" />
                  <span className="uppercase font-semibold tracking-wider">
                    {language === "hi" ? "एआई सहसंबद्ध द्वितीयक प्रभाव" : "AI Heuristic Secondary Links"}
                  </span>
                </div>
                <span className="font-mono text-[11px]">
                  {filteredLinks.length} {language === "hi" ? "लिंक्स" : "correlated"}
                </span>
              </div>

              {filteredLinks.length === 0 ? (
                <div className="p-8 text-center bg-[#0E0E0E] rounded-2xl border border-[#222222] text-[#71717A] text-xs">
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
                            ? "bg-[#091514] border-[#0D9488]/40"
                            : isDismissed
                            ? "bg-[#140D0E] border-[#EF4444]/25 opacity-75"
                            : "bg-[#0E0E0E] border-[#222222] hover:border-[#333333]"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-mono text-[#71717A] bg-[#141414] px-2 py-0.5 rounded border border-[#292929]">
                                {link.id}
                              </span>
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#14B8A6] bg-[#0D2926] px-2 py-0.5 rounded border border-[#0D9488]/30">
                                {link.sector}
                              </span>
                              {isVerified && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2DD4BF] bg-[#0D2926] px-2 py-0.5 rounded border border-[#0D9488]/40">
                                  <CheckCircle2 className="size-3" />
                                  {language === "hi" ? "सत्यापित" : "Verified Link"}
                                </span>
                              )}
                              {isPending && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FBBF24] bg-[#1F1608] px-2 py-0.5 rounded border border-[#F59E0B]/30">
                                  <HelpCircle className="size-3" />
                                  {language === "hi" ? "एआई सुझाव (अपुष्ट)" : "AI Suggested (Unverified)"}
                                </span>
                              )}
                              {isDismissed && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#F87171] bg-[#1C1314] px-2 py-0.5 rounded border border-[#EF4444]/30">
                                  <AlertTriangle className="size-3" />
                                  {language === "hi" ? "खारिज संबंध" : "Dismissed Correlation"}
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
                              <div className="text-[11px] text-[#A1A1AA] bg-[#080808] p-2.5 rounded-lg border border-[#222222] mt-2">
                                <span className="text-[#71717A] font-medium">
                                  {link.verifiedBy || "Inspector"}:
                                </span>{" "}
                                {link.verificationNote}
                              </div>
                            )}
                          </div>

                          {/* Confidence & Actions */}
                          <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#222222]">
                            <div className="text-right">
                              <span className="text-[10px] uppercase text-[#71717A] font-semibold block">
                                {language === "hi" ? "विश्वास स्कोर" : "Correlation"}
                              </span>
                              <span className="text-sm font-mono font-bold text-[#14B8A6]">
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
                                  className="h-7 text-[11px] bg-[#0D2926] hover:bg-[#0F766E] text-[#2DD4BF] hover:text-white border-[#0D9488]/40 px-2.5 rounded-md"
                                >
                                  {language === "hi" ? "सत्यापित करें" : "Verify"}
                                </Button>
                              )}
                              {!isDismissed && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDismiss(link.id)}
                                  className="h-7 text-[11px] bg-[#141414] hover:bg-[#1C1314] text-[#A1A1AA] hover:text-[#F87171] border-[#292929] hover:border-[#EF4444]/30 px-2.5 rounded-md"
                                >
                                  {language === "hi" ? "खारिज करें" : "Dismiss"}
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
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-colors">
          <CardHeader className="p-4 border-b border-[#222222] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Droplets className="size-4 text-[#14B8A6]" />
              {t("ripple.infraLayerTitle", "Infrastructure Layer")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2 text-xs text-[#A1A1AA]">
            <p className="leading-relaxed">
              {t("ripple.infraLayerDesc", "Monitors primary municipal lifelines: water pressure, sewer lines, and storm drains.")}
            </p>
            <div className="pt-2 border-t border-[#222222] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.activeCorrelatedNodes", "Active Correlated Nodes:")}</span>
              <span className="text-[#14B8A6] font-bold">{t("ripple.complaintsCount", "14 Complaints")}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-colors">
          <CardHeader className="p-4 border-b border-[#222222] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Bus className="size-4 text-[#F59E0B]" />
              {t("ripple.mobilityTransitTitle", "Mobility & Transit")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2 text-xs text-[#A1A1AA]">
            <p className="leading-relaxed">
              {t("ripple.mobilityTransitDesc", "Predicts arterial speed reductions, bus line blockages, and traffic light compensation.")}
            </p>
            <div className="pt-2 border-t border-[#222222] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.detourTimeAverted", "Detour Time Averted:")}</span>
              <span className="text-[#F59E0B] font-bold">{t("ripple.hoursSaved", "4.5 Hours")}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-colors">
          <CardHeader className="p-4 border-b border-[#222222] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Shield className="size-4 text-[#14B8A6]" />
              {t("ripple.safetyShieldTitle", "Public Safety Shield")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2 text-xs text-[#A1A1AA]">
            <p className="leading-relaxed">
              {t("ripple.safetyShieldDesc", "Guarantees auxiliary utility buffers for hospitals, emergency clinics, and fire response routes.")}
            </p>
            <div className="pt-2 border-t border-[#222222] flex justify-between font-mono text-[11px]">
              <span className="text-[#71717A]">{t("ripple.safetyContinuity", "Safety Continuity:")}</span>
              <span className="text-[#22C55E] font-bold">{t("ripple.protected100", "100% Protected")}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
