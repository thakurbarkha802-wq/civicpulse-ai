import { useState } from "react"
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Network,
  Layers,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  GitFork,
  ExternalLink,
  Info,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { analyzeComplaint, getApiEndpoint } from "@/services/aiService"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

export function AiAnalysisPanel({ complaint }) {
  const { t, language } = useLanguage()
  const { isDemoMode } = useAuth()
  const [targetId, setTargetId] = useState(complaint?.id || "")
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [attemptedEndpoint, setAttemptedEndpoint] = useState("")

  const handleRunAnalysis = async (e) => {
    if (e) e.preventDefault()
    if (loading) return // Prevent duplicate concurrent requests

    const idToAnalyze = (targetId || complaint?.id || "").trim()
    if (!idToAnalyze) {
      setError(t("officer.errMissingComplaintId", "A valid Complaint ID is required."))
      return
    }

    setLoading(true)
    setError(null)
    setAttemptedEndpoint(getApiEndpoint(`ai/analyze-complaint/${encodeURIComponent(idToAnalyze)}`))

    try {
      const res = await analyzeComplaint(idToAnalyze)
      setAnalysis(res.data)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  // Severity color mapping
  const getSeverityBadgeClass = (severity) => {
    const s = (severity || "").toLowerCase()
    if (s.includes("crit")) return "bg-[#200F0F] text-[#F87171] border-[#EF4444]/40"
    if (s.includes("high")) return "bg-[#251A0A] text-[#FBBF24] border-[#F59E0B]/40"
    if (s.includes("med")) return "bg-[#1C180B] text-[#FCD34D] border-[#FBBF24]/30"
    if (s.includes("low")) return "bg-[#0E2316] text-emerald-400 border-emerald-500/30"
    return "bg-[#141414] text-[#A1A1AA] border-[#222222]"
  }

  // Civic Ripple level color mapping
  const getRippleLevelClass = (level) => {
    const l = (level || "").toLowerCase()
    if (l.includes("high") || l.includes("crit")) return "bg-[#200F0F] text-[#F87171] border-[#EF4444]/30"
    if (l.includes("mod") || l.includes("med")) return "bg-[#251A0A] text-[#FBBF24] border-[#F59E0B]/30"
    if (l.includes("low")) return "bg-[#0E2316] text-emerald-400 border-emerald-500/30"
    return "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30"
  }

  return (
    <div className="rounded-xl border border-[#1C1C1C] bg-[#0A0A0A] p-4 sm:p-5 space-y-4 shadow-xs min-w-0">
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A] pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              <Sparkles className="size-3.5" />
            </span>
            <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
              {t("officer.aiAnalysisTitle", "AI-Generated Complaint Analysis")}
            </h4>
            <span className="text-[10px] font-mono text-[#71717A] bg-[#141414] border border-[#222222] px-2 py-0.5 rounded">
              POST /api/ai/analyze-complaint/{`{id}`}
            </span>
          </div>
          <p className="text-[11px] text-[#A1A1AA] leading-snug">
            {t(
              "officer.aiAnalysisNotice",
              "AI-generated analysis. Root-cause outputs and correlations are hypotheses requiring authorized officer verification."
            )}
          </p>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            onClick={handleRunAnalysis}
            disabled={loading}
            className="text-xs bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1.5 rounded-lg shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <>
                <RefreshCw className="size-3.5 animate-spin" />
                <span>{t("officer.btnAnalysing", "Analysing...")}</span>
              </>
            ) : (
              <>
                <Sparkles className="size-3.5 text-teal-200" />
                <span>{t("officer.btnAnalyseComplaint", "Analyse Complaint")}</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Target Backend ID Input (Allows querying actual database IDs if different from client mock) */}
      <div className="rounded-lg bg-[#0C0C0C] border border-[#1A1A1A] p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#71717A]">
          <span className="text-[11px] font-semibold text-[#A1A1AA] font-mono">
            {t("officer.analysisTargetId", "Target Backend Complaint ID:")}
          </span>
          <input
            type="text"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            disabled={loading}
            placeholder={complaint?.id || "e.g. CP-CIT-2026-9041"}
            className="h-7 px-2 font-mono text-xs text-[#2DD4BF] bg-[#141414] border border-[#222222] rounded focus:outline-none focus:ring-1 focus:ring-[#0D9488] w-44 sm:w-56"
          />
        </div>
        <span className="text-[10px] text-[#71717A] font-mono">
          Auth: Bearer JWT • Endpoint: /ai/analyze-complaint/{targetId || ":id"}
        </span>
      </div>

      {/* ─── LOADING STATE ─── */}
      {loading && (
        <div className="p-8 rounded-xl bg-[#080808] border border-[#1A1A1A] text-center space-y-3">
          <div className="inline-flex p-3 rounded-full bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
            <RefreshCw className="size-6 animate-spin" />
          </div>
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-[#F8FAFC]">
              {language === "hi" ? "बैकएंड एआई सेवा से विश्लेषण प्राप्त किया जा रहा है..." : "Querying AI Analysis Endpoint..."}
            </h5>
            <p className="text-[11px] text-[#71717A] font-mono break-all max-w-md mx-auto">
              POST {attemptedEndpoint}
            </p>
          </div>
        </div>
      )}

      {/* ─── ERROR / DEMO OFFLINE STATE ─── */}
      {!loading && error && (
        <div className="rounded-xl bg-[#140A0A] border border-[#EF4444]/30 p-4 space-y-3 text-xs">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="size-4 text-[#F87171] shrink-0 mt-0.5" />
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-semibold text-[#F87171]">
                  {error.isNetworkError
                    ? t("officer.backendOfflineTitle", "Backend AI Endpoint Offline / Unreachable")
                    : error.status === 401
                    ? t("officer.unauthorizedTitle", "Authentication Required (401 Unauthorized)")
                    : error.status === 404
                    ? t("officer.notFoundTitle", "Complaint Record Not Found (404)")
                    : t("officer.apiErrorTitle", "AI Analysis Request Failed")}
                </span>
                {error.status && (
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#200F0F] text-[#F87171] border border-[#EF4444]/30">
                    HTTP {error.status}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#A1A1AA] leading-relaxed break-words">
                {error.message}
              </p>
              {error.endpoint && (
                <p className="text-[10px] text-[#71717A] font-mono break-all pt-1 border-t border-[#222222]">
                  Target Endpoint: {error.endpoint}
                </p>
              )}
            </div>
          </div>

          {/* Honest Demo State Notice */}
          <div className="rounded-lg bg-[#0C0C0C] border border-[#1F1F1F] p-3 text-[11px] text-[#71717A] space-y-1">
            <div className="flex items-center gap-1.5 text-[#FBBF24] font-medium font-mono text-[10px] uppercase">
              <Info className="size-3 text-[#FBBF24]" />
              <span>{isDemoMode ? t("brand.mockBadge", "Mock Simulation Mode Active") : "Backend Offline Mode"}</span>
            </div>
            <p className="text-[#A1A1AA]">
              {t(
                "officer.analysisOfflineDemo",
                "Demo Mode / Backend Offline: Real backend AI analysis requires a reachable API server and an Officer/Admin JWT Bearer token."
              )}
            </p>
          </div>
        </div>
      )}

      {/* ─── EMPTY STATE (Before User Clicked Analyse) ─── */}
      {!loading && !error && !analysis && (
        <div className="p-6 rounded-xl bg-[#080808] border border-[#1A1A1A] text-center space-y-3">
          <div className="inline-flex p-2.5 rounded-xl bg-[#111111] text-[#71717A] border border-[#222222]">
            <Sparkles className="size-5 text-[#2DD4BF]" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h5 className="text-xs font-semibold text-[#F8FAFC]">
              {t("officer.noAnalysisYet", "Ready for AI Complaint Analysis")}
            </h5>
            <p className="text-[11px] text-[#71717A] leading-relaxed">
              {t(
                "officer.analysisEmpty",
                "No live backend analysis performed yet. Click 'Analyse Complaint' to query the real-time AI service."
              )}
            </p>
          </div>
        </div>
      )}

      {/* ─── SUCCESS STATE: STRUCTURED BACKEND ANALYSIS PANEL ─── */}
      {!loading && !error && analysis && (
        <div className="space-y-3.5">
          {/* Top Metric Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {/* 1. Severity & Score */}
            <div className="p-3 rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] space-y-1 min-w-0">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.colSeverity", "Severity")}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded border font-mono ${getSeverityBadgeClass(
                    analysis.severity
                  )}`}
                >
                  {analysis.severity || "—"}
                </span>
                {analysis.severityScore !== null && (
                  <span className="text-[11px] font-mono text-[#A1A1AA]">
                    {analysis.severityScore <= 1 && analysis.severityScore > 0
                      ? `(${(analysis.severityScore * 100).toFixed(0)}%)`
                      : `(Score: ${analysis.severityScore})`}
                  </span>
                )}
              </div>
              {analysis.severityReason && (
                <p className="text-[10px] text-[#71717A] pt-0.5 truncate" title={analysis.severityReason}>
                  {analysis.severityReason}
                </p>
              )}
            </div>

            {/* 2. Text Similarity */}
            <div className="p-3 rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] space-y-1 min-w-0">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.textSimilarity", "Text Similarity")}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-bold font-mono text-[#2DD4BF]">
                  {analysis.similarityScore !== null
                    ? analysis.similarityScore <= 1
                      ? `${(analysis.similarityScore * 100).toFixed(1)}%`
                      : `${analysis.similarityScore}`
                    : "—"}
                </span>
              </div>
            </div>

            {/* 3. Duplicate Detection */}
            <div className="p-3 rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] space-y-1 min-w-0">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.duplicateStatus", "Duplicate Status")}
              </span>
              <div>
                {analysis.isDuplicate === true ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F87171] bg-[#200F0F] border border-[#EF4444]/30 px-2 py-0.5 rounded font-mono">
                    <AlertTriangle className="size-3" />
                    {t("officer.isDuplicate", "Possible Duplicate")}
                  </span>
                ) : analysis.isDuplicate === false ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-[#0E2316] border border-emerald-500/30 px-2 py-0.5 rounded font-mono">
                    <CheckCircle2 className="size-3" />
                    {t("officer.notDuplicate", "Unique Incident")}
                  </span>
                ) : (
                  <span className="text-xs text-[#71717A] font-mono">—</span>
                )}
              </div>
            </div>

            {/* 4. Civic Ripple Score & Level */}
            <div className="p-3 rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] space-y-1 min-w-0">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.rippleScore", "Civic Ripple Score")}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-sm font-bold font-mono text-[#2DD4BF]">
                  {analysis.rippleScore !== null
                    ? `${typeof analysis.rippleScore === "number" ? Number(analysis.rippleScore).toFixed(1) : analysis.rippleScore}/100`
                    : "—"}
                </span>
                {analysis.rippleLevel && (
                  <span
                    className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border font-mono ${getRippleLevelClass(
                      analysis.rippleLevel
                    )}`}
                  >
                    {analysis.rippleLevel}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Root-Cause Hypothesis Card */}
          <div className="rounded-xl border border-[#0D9488]/30 bg-[#0A1615] p-3.5 sm:p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF] flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-[#14B8A6]" />
                {t("officer.rootCauseHypothesis", "Root-Cause Hypothesis")}
              </span>
              <span className="text-[10px] font-mono text-[#FBBF24] bg-[#251A0A] border border-[#F59E0B]/30 px-2 py-0.5 rounded">
                {language === "hi" ? "अधिकारी सत्यापन अपेक्षित" : "Heuristic Hypothesis"}
              </span>
            </div>
            <p className="text-xs text-[#F8FAFC] leading-relaxed break-words">
              {analysis.rootCauseHypothesis || (
                <span className="text-[#71717A] italic">
                  {language === "hi" ? "मॉडल द्वारा कोई मूलभूत विफलता परिकल्पना उपलब्ध नहीं कराई गई।" : "No root-cause hypothesis returned by model."}
                </span>
              )}
            </p>
          </div>

          {/* Reason & Signals Card */}
          {analysis.reason && (
            <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-3.5 space-y-1 text-xs">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.analysisReason", "Reasoning & Signals")}
              </span>
              <p className="text-[#A1A1AA] leading-relaxed break-words">
                {analysis.reason}
              </p>
            </div>
          )}

          {/* Actionable Recommendation Card */}
          {analysis.recommendation && (
            <div className="rounded-xl border border-[#0D9488]/25 bg-[#081211] p-3.5 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-[#2DD4BF] font-semibold text-xs">
                <ShieldCheck className="size-3.5" />
                <span>{t("officer.recommendation", "Recommended Action")}</span>
              </div>
              <p className="text-[#F8FAFC] leading-relaxed break-words">
                {analysis.recommendation}
              </p>
            </div>
          )}

          {/* Related Complaints List */}
          <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-semibold text-[#71717A] font-mono block">
                {t("officer.relatedComplaintsTitle", "Related Complaints")}
              </span>
              <span className="text-[10px] font-mono text-[#A1A1AA]">
                {analysis.rippleRelatedCount ?? analysis.relatedComplaints.length} {language === "hi" ? "लिंक्स" : "linked"}
              </span>
            </div>

            {analysis.keywords && analysis.keywords.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pb-1 border-b border-[#1A1A1A]">
                <span className="text-[10px] text-[#71717A] font-mono">Keywords:</span>
                {analysis.keywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono text-[#2DD4BF] bg-[#0D2926] px-1.5 py-0.5 rounded border border-[#0D9488]/30"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            )}

            {analysis.relatedComplaints.length === 0 ? (
              <p className="text-[11px] text-[#71717A] italic">
                {t("officer.noRelatedComplaints", "No related complaints linked by model.")}
              </p>
            ) : (
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {analysis.relatedComplaints.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-2 rounded-lg bg-[#111111] border border-[#222222] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold text-[#2DD4BF] block truncate">
                        {item.id}
                      </span>
                      <span className="text-[11px] text-[#A1A1AA] truncate block">
                        {item.title}
                      </span>
                    </div>
                    {item.similarity !== null && (
                      <span className="text-[10px] font-mono text-[#FBBF24] shrink-0 bg-[#251A0A] px-1.5 py-0.5 rounded border border-[#F59E0B]/25">
                        Sim: {(item.similarity * 100).toFixed(0)}%
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
