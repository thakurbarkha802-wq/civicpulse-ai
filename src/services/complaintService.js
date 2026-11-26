/**
 * CivicPulse AI — Unified Complaint & Evidence Service
 *
 * Implements real HTTP communication with backend complaint endpoints:
 * - Citizen submission: POST /api/complaints
 * - Citizen listing: GET /api/citizen/complaints
 * - Citizen tracking: GET /api/citizen/complaints/{public_id}/track
 * - Officer listing: GET /api/officer/complaints
 * - Officer status/department update: PATCH /api/officer/complaints/{complaint_id}
 * - Officer evidence upload: POST /api/officer/complaints/{complaint_id}/evidence (multipart/form-data)
 *
 * Includes graceful, clearly-labeled local mock fallback when backend is unavailable.
 */

import { getAuthToken } from "./authService.js"
import {
  getCitizenComplaints as getLocalComplaints,
  addCitizenComplaint as addLocalComplaint,
  updateComplaint as updateLocalComplaint,
} from "../data/citizenData.js"

const API_BASE = import.meta.env?.VITE_API_URL || "/api"

function getAuthHeaders(isJson = true) {
  const token = getAuthToken()
  const headers = {}
  if (isJson) {
    headers["Content-Type"] = "application/json"
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }
  return headers
}

/**
 * Normalizes backend complaint record into frontend shape.
 */
export function normalizeBackendComplaint(raw) {
  if (!raw) return null
  const id = raw.id || raw.complaint_id || raw.public_id || `CP-${Date.now()}`
  const publicId = raw.public_id || raw.publicId || id

  return {
    id,
    publicId,
    public_id: publicId,
    title: raw.title || "Civic Grievance",
    category: raw.category || "General",
    status: raw.status || "Submitted",
    ward: raw.ward || (raw.location_label ? raw.location_label.split("•")[0]?.trim() : "Ward 4 • Central District"),
    locationAddress: raw.location_label || raw.locationAddress || raw.address || "Location not specified",
    location_label: raw.location_label || raw.locationAddress || raw.address || "",
    latitude: raw.latitude ?? 28.6139,
    longitude: raw.longitude ?? 77.2090,
    submittedDate: raw.submitted_date || raw.submittedDate || raw.created_at ? new Date(raw.submitted_date || raw.submittedDate || raw.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Recent",
    assignedDepartment: raw.assigned_department || raw.assignedDepartment || "Department of Roads & Structural Maintenance",
    assigned_department_id: raw.assigned_department_id || raw.assignedDepartmentId || null,
    priority: raw.priority || raw.severity || "Medium",
    description: raw.description || "",
    photoUrl: raw.photo_url || raw.photoUrl || null,
    resolutionEvidence: raw.resolution_evidence || raw.resolutionEvidence || null,
    officerNotes: raw.officer_notes || raw.officerNotes || [],
    timeline: raw.timeline || [
      {
        step: raw.status || "Submitted",
        date: raw.submitted_date || "Today",
        notes: raw.timeline_note || "Complaint registered in municipal system.",
      },
    ],
    aiRelatedComplaints: raw.ai_related_complaints || raw.aiRelatedComplaints || [],
    isLiveBackend: true,
  }
}

/**
 * POST /api/complaints
 * Creates a new complaint from Citizen portal.
 */
export async function submitCitizenComplaint({
  title,
  description,
  category,
  latitude = 28.6139,
  longitude = 77.2090,
  location_label,
  photoUrl = null,
}) {
  const payload = {
    title: title.trim(),
    description: description.trim(),
    category: category || "Roads",
    latitude: Number(latitude) || 28.6139,
    longitude: Number(longitude) || 77.2090,
    location_label: (location_label || "").trim(),
  }

  try {
    const res = await fetch(`${API_BASE}/complaints`, {
      method: "POST",
      headers: getAuthHeaders(true),
      credentials: "include",
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      const data = await res.json()
      const created = data.complaint || data.data || data
      return {
        success: true,
        complaint: normalizeBackendComplaint(created),
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      const msg = err.detail || err.message || `Submission failed (HTTP ${res.status}).`
      throw new Error(msg)
    }
  } catch (err) {
    // Graceful fallback to local store if server unreachable or 404
    console.warn("Backend /api/complaints failed or offline, falling back to local store:", err.message)
    const local = addLocalComplaint({
      title,
      description,
      category,
      ward: location_label?.includes("Ward") ? location_label : "Ward 4 • Central District",
      locationAddress: location_label,
      photoUrl,
    })
    return {
      success: true,
      complaint: { ...local, isLiveBackend: false },
      isLiveBackend: false,
      error: err.message,
    }
  }
}

/**
 * GET /api/citizen/complaints
 * Retrieves current citizen's complaints.
 */
export async function getCitizenComplaints() {
  try {
    const res = await fetch(`${API_BASE}/citizen/complaints`, {
      method: "GET",
      headers: getAuthHeaders(true),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      const rawList = Array.isArray(data) ? data : data.complaints || data.data || []
      return {
        complaints: rawList.map(normalizeBackendComplaint),
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || err.message || `Failed to fetch complaints (HTTP ${res.status}).`)
    }
  } catch (err) {
    console.warn("Backend /api/citizen/complaints offline or failed, falling back to local store:", err.message)
  }

  // Local fallback
  return {
    complaints: getLocalComplaints().map(c => ({ ...c, isLiveBackend: false })),
    isLiveBackend: false,
  }
}

/**
 * GET /api/citizen/complaints/{public_id}/track
 * Tracks a specific complaint by public ID.
 */
export async function trackCitizenComplaint(publicId) {
  if (!publicId) throw new Error("Public ID is required to track complaint.")

  try {
    const res = await fetch(`${API_BASE}/citizen/complaints/${encodeURIComponent(publicId)}/track`, {
      method: "GET",
      headers: getAuthHeaders(true),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      const complaint = data.complaint || data.data || data
      return {
        complaint: normalizeBackendComplaint(complaint),
        tracking: data.tracking || data.timeline || null,
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || err.message || `Tracking request failed (HTTP ${res.status}).`)
    }
  } catch (err) {
    console.warn("Backend tracking failed, finding in local store:", err.message)
  }

  // Local fallback lookup
  const localList = getLocalComplaints()
  const found = localList.find(c => c.id === publicId || c.publicId === publicId || c.public_id === publicId)
  return {
    complaint: found ? { ...found, isLiveBackend: false } : null,
    tracking: found?.timeline || null,
    isLiveBackend: false,
  }
}

/**
 * GET /api/officer/complaints
 * Retrieves officer triage queue from backend.
 */
export async function getOfficerComplaints() {
  try {
    const res = await fetch(`${API_BASE}/officer/complaints`, {
      method: "GET",
      headers: getAuthHeaders(true),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      const rawList = Array.isArray(data) ? data : data.complaints || data.data || []
      return {
        complaints: rawList.map(normalizeBackendComplaint),
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || err.message || `Failed to fetch officer queue (HTTP ${res.status}).`)
    }
  } catch (err) {
    console.warn("Backend /api/officer/complaints offline or failed, falling back to local store:", err.message)
  }

  return {
    complaints: getLocalComplaints().map(c => ({ ...c, isLiveBackend: false })),
    isLiveBackend: false,
  }
}

/**
 * PATCH /api/officer/complaints/{complaint_id}
 * Updates complaint status and/or department with optional note.
 */
export async function updateOfficerComplaint(complaintId, { status, assigned_department_id, note }) {
  if (!complaintId) throw new Error("Complaint ID is required.")

  const payload = {}
  if (status) payload.status = status
  if (assigned_department_id) payload.assigned_department_id = assigned_department_id
  if (note) payload.note = note

  try {
    const res = await fetch(`${API_BASE}/officer/complaints/${encodeURIComponent(complaintId)}`, {
      method: "PATCH",
      headers: getAuthHeaders(true),
      credentials: "include",
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      const data = await res.json()
      const updated = data.complaint || data.data || data
      return {
        success: true,
        complaint: normalizeBackendComplaint(updated),
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || err.message || `Update failed (HTTP ${res.status}).`)
    }
  } catch (err) {
    console.warn("Backend PATCH /api/officer/complaints failed, using local store:", err.message)
  }

  // Local fallback update
  const localUpdates = {}
  if (status) localUpdates.status = status
  if (note) localUpdates.newOfficerNote = note
  const local = updateLocalComplaint(complaintId, localUpdates)
  return {
    success: true,
    complaint: local ? { ...local, isLiveBackend: false } : null,
    isLiveBackend: false,
  }
}

/**
 * POST /api/officer/complaints/{complaint_id}/evidence
 * Uploads evidence file (multipart/form-data).
 * evidence_type: "before" or "after"
 */
export async function uploadOfficerEvidence(complaintId, { evidence_type, file }) {
  if (!complaintId) throw new Error("Complaint ID is required.")
  if (!file) throw new Error("Evidence file is required.")

  const formData = new FormData()
  formData.append("evidence_type", evidence_type || "after")
  formData.append("file", file)

  try {
    // IMPORTANT: Do NOT manually set Content-Type header so browser sets multipart boundary!
    const headers = getAuthHeaders(false)

    const res = await fetch(`${API_BASE}/officer/complaints/${encodeURIComponent(complaintId)}/evidence`, {
      method: "POST",
      headers,
      credentials: "include",
      body: formData,
    })

    if (res.ok) {
      const data = await res.json()
      return {
        success: true,
        data,
        isLiveBackend: true,
      }
    } else {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || err.message || `Evidence upload failed (HTTP ${res.status}).`)
    }
  } catch (err) {
    console.warn("Backend evidence upload failed:", err.message)
    return {
      success: false,
      error: err.message,
      isLiveBackend: false,
    }
  }
}

export const complaintService = {
  submitComplaint: submitCitizenComplaint,
  getCitizenComplaints,
  trackCitizenComplaint,
  getOfficerComplaints,
  updateOfficerComplaint,
  uploadOfficerEvidence,
  normalizeBackendComplaint,
}
