/**
 * CivicPulse AI — AI Analysis Service
 *
 * Implements real HTTP communication with backend AI analysis endpoint:
 * POST /api/ai/analyze-complaint/{complaint_id}
 *
 * Headers:
 * - Content-Type: application/json
 * - Authorization: Bearer <access_token>
 */

import { getAuthToken } from "./authService.js"

/**
 * Resolves the full URL for any API path against configured VITE_API_URL.
 * Handles variations in leading/trailing slashes and duplicate "/api" prefixes.
 */
export function getApiEndpoint(path) {
  const rawBase = (import.meta.env?.VITE_API_URL || "/api").trim()
  const base = rawBase.replace(/\/+$/, "")
  const cleanPath = path.replace(/^\/+/, "")

  // Avoid duplicate /api/api if base already ends with /api and path starts with api/
  if (base.endsWith("/api") && cleanPath.startsWith("api/")) {
    return `${base}/${cleanPath.slice(4)}`
  }
  return `${base}/${cleanPath}`
}

/**
 * Normalizes backend AI analysis response into a consistent, safely-typed object.
 * Strictly aligns with the confirmed backend API response contract:
 * {
 *   status: "success",
 *   message: "...",
 *   complaint_id: "...",
 *   public_id: "...",
 *   analysis: {
 *     cleaned_text: "...",
 *     keywords: [...],
 *     severity: { severity: "Medium", score: 2, reason: "..." },
 *     similarity: 0.319,
 *     possible_duplicate: false,
 *     ripple_score: 84.55,
 *     ripple_level: "Strong Ripple",
 *     ripple_related_count: 2,
 *     root_cause: { hypothesis: "...", reason: "...", recommendation: "..." },
 *     related_complaints: [...]
 *   }
 * }
 */
export function normalizeAiAnalysisResponse(data) {
  if (!data || typeof data !== "object") return null

  // IMPORTANT: Parse all AI result fields from response.analysis per contract
  const analysis = data.analysis && typeof data.analysis === "object" ? data.analysis : data

  // Root fields from backend response
  const complaintId = data.complaint_id || analysis.complaint_id || null
  const publicId = data.public_id || analysis.public_id || null
  const status = data.status || "success"
  const message = data.message || null

  // 1. Severity analysis: { severity: "Medium", score: 2, reason: "..." }
  const rawSevObj = analysis.severity
  let severity
  let severityScore
  let severityReason = null

  if (typeof rawSevObj === "object" && rawSevObj !== null) {
    severity = rawSevObj.severity || rawSevObj.level || null
    severityScore = rawSevObj.score ?? null
    severityReason = rawSevObj.reason || null
  } else if (typeof rawSevObj === "string") {
    severity = rawSevObj
    severityScore = analysis.severity_score ?? analysis.severityScore ?? null
  } else {
    severity = analysis.severity_level || analysis.severityLevel || null
    severityScore = analysis.severity_score ?? analysis.severityScore ?? null
  }

  // 2. Text similarity: response.analysis.similarity
  const similarityScore =
    analysis.similarity ??
    analysis.similarity_score ??
    analysis.text_similarity ??
    analysis.similarityScore ??
    analysis.textSimilarity ??
    null

  // 3. Duplicate detection: response.analysis.possible_duplicate
  const isDuplicate =
    analysis.possible_duplicate ??
    analysis.is_duplicate ??
    analysis.duplicate_status ??
    analysis.is_possible_duplicate ??
    analysis.isDuplicate ??
    analysis.possibleDuplicate ??
    null

  // 4. Civic Ripple score and level: response.analysis.ripple_score, ripple_level, ripple_related_count
  const rippleScore =
    analysis.ripple_score ??
    analysis.civic_ripple_score ??
    analysis.civicRippleScore ??
    analysis.rippleScore ??
    null

  const rippleLevel =
    analysis.ripple_level ??
    analysis.civic_ripple_level ??
    analysis.civicRippleLevel ??
    analysis.rippleLevel ??
    null

  const rippleRelatedCount =
    analysis.ripple_related_count ??
    (Array.isArray(analysis.related_complaints) ? analysis.related_complaints.length : null)

  // 5. Root-cause hypothesis, reason, recommendation: response.analysis.root_cause: { hypothesis, reason, recommendation }
  const rawRootCause = analysis.root_cause
  let rootCauseHypothesis = null
  let rootCauseReason = null
  let rootCauseRecommendation = null

  if (typeof rawRootCause === "object" && rawRootCause !== null) {
    rootCauseHypothesis = rawRootCause.hypothesis || null
    rootCauseReason = rawRootCause.reason || null
    rootCauseRecommendation = rawRootCause.recommendation || null
  } else if (typeof rawRootCause === "string") {
    rootCauseHypothesis = rawRootCause
  }

  // Fallbacks for flat naming if not in root_cause object
  if (!rootCauseHypothesis) {
    rootCauseHypothesis =
      analysis.root_cause_hypothesis ||
      analysis.hypothesis ||
      analysis.rootCauseHypothesis ||
      null
  }

  const reason =
    rootCauseReason ||
    severityReason ||
    analysis.reason ||
    analysis.root_cause_reason ||
    analysis.rationale ||
    null

  const recommendation =
    rootCauseRecommendation ||
    analysis.recommendation ||
    analysis.recommended_action ||
    analysis.action_recommendation ||
    null

  // 6. Related complaints: response.analysis.related_complaints
  let relatedComplaints = []
  const rawRelated = analysis.related_complaints ?? analysis.relatedComplaints ?? analysis.related_tickets
  if (Array.isArray(rawRelated)) {
    relatedComplaints = rawRelated.map((item) => {
      if (typeof item === "string") return { id: item, title: item, similarity: null }
      if (item && typeof item === "object") {
        return {
          id: item.id || item.complaint_id || item.public_id || "Unknown ID",
          title: item.title || item.description || item.id || "Related Grievance",
          similarity: item.similarity ?? item.score ?? null,
          category: item.category || item.sector || null,
        }
      }
      return { id: String(item), title: String(item), similarity: null }
    })
  }

  // 7. Cleaned text and keywords
  const cleanedText = analysis.cleaned_text || null
  const keywords = Array.isArray(analysis.keywords) ? analysis.keywords : []

  return {
    raw: data,
    status,
    message,
    complaintId,
    publicId,
    severity,
    severityScore: severityScore !== null ? Number(severityScore) : null,
    severityReason,
    similarityScore: similarityScore !== null ? Number(similarityScore) : null,
    isDuplicate: isDuplicate !== null ? Boolean(isDuplicate) : null,
    rippleScore: rippleScore !== null ? Number(rippleScore) : null,
    rippleLevel: rippleLevel ? String(rippleLevel) : null,
    rippleRelatedCount: rippleRelatedCount !== null ? Number(rippleRelatedCount) : relatedComplaints.length,
    relatedComplaints,
    rootCauseHypothesis: rootCauseHypothesis ? String(rootCauseHypothesis) : null,
    reason: reason ? String(reason) : null,
    recommendation: recommendation ? String(recommendation) : null,
    cleanedText,
    keywords,
    analyzedAt: analysis.analyzed_at || new Date().toISOString(),
  }
}

/**
 * Calls POST /api/ai/analyze-complaint/{complaint_id} with JWT Bearer authentication.
 * Per backend contract:
 * - Method: POST
 * - Path: /api/ai/analyze-complaint/{complaint_id}
 * - No request body (strictly body-less POST)
 * - Headers: Authorization: Bearer <token>
 */
export async function analyzeComplaint(complaintId, customToken = null) {
  const cleanId = (complaintId || "").trim()
  if (!cleanId) {
    throw new Error("A valid complaint ID is required for AI analysis.")
  }

  const endpoint = getApiEndpoint(`ai/analyze-complaint/${encodeURIComponent(cleanId)}`)
  const token = customToken || getAuthToken()

  const headers = {
    "Accept": "application/json",
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers,
      // Strictly NO body - empty POST per backend contract
    })
  } catch (netErr) {
    const err = new Error(
      `Network connection to AI backend failed at ${endpoint} (${netErr.message || "Failed to fetch"}). Please ensure the backend server is running and accessible.`
    )
    err.isNetworkError = true
    err.endpoint = endpoint
    throw err
  }

  if (!response.ok) {
    let errorDetail = `Backend returned status ${response.status} (${response.statusText || "Error"})`
    try {
      const errBody = await response.json()
      if (errBody?.detail) {
        errorDetail = typeof errBody.detail === "string" ? errBody.detail : JSON.stringify(errBody.detail)
      } else if (errBody?.message) {
        errorDetail = errBody.message
      }
    } catch {
      // Non-JSON response body
    }

    const err = new Error(errorDetail)
    err.status = response.status
    err.endpoint = endpoint
    throw err
  }

  const rawData = await response.json()
  const normalized = normalizeAiAnalysisResponse(rawData)

  return {
    success: true,
    data: normalized,
    raw: rawData,
    endpoint,
  }
}

export const aiService = {
  analyzeComplaint,
  normalizeAiAnalysisResponse,
  getApiEndpoint,
}
