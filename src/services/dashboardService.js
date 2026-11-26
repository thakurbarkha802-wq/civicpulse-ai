/**
 * CivicPulse AI — Unified Dashboard Service
 *
 * Implements real HTTP communication with backend dashboard endpoints:
 * - Citizen Dashboard: GET /api/citizen/dashboard (returns welcome information only)
 * - Officer Dashboard: GET /api/officer/dashboard (returns welcome information only)
 * - Admin Dashboard:   GET /api/admin/dashboard   (returns statistics, department counts, recent complaints)
 *
 * Important:
 * Citizen and Officer dashboard endpoints return welcome info only, NOT statistics.
 * The service clearly separates and labels live backend data from simulated heuristics.
 */

import { getAuthToken } from "./authService.js"

const API_BASE = import.meta.env?.VITE_API_URL || "/api"

function getAuthHeaders() {
  const token = getAuthToken()
  const headers = {
    "Content-Type": "application/json",
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }
  return headers
}

/**
 * GET /api/citizen/dashboard
 * Note: Returns welcome information only, not statistics.
 */
export async function getCitizenDashboard() {
  try {
    const res = await fetch(`${API_BASE}/citizen/dashboard`, {
      method: "GET",
      headers: getAuthHeaders(),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      return {
        success: true,
        welcome: data.welcome || data.message || data.user_name || null,
        user: data.user || null,
        isLiveBackend: true,
        data,
      }
    }
  } catch (err) {
    console.warn("Backend /api/citizen/dashboard offline:", err.message)
  }

  return {
    success: false,
    welcome: null,
    isLiveBackend: false,
  }
}

/**
 * GET /api/officer/dashboard
 * Note: Returns welcome information only, not statistics.
 */
export async function getOfficerDashboard() {
  try {
    const res = await fetch(`${API_BASE}/officer/dashboard`, {
      method: "GET",
      headers: getAuthHeaders(),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      return {
        success: true,
        welcome: data.welcome || data.message || data.officer_name || null,
        user: data.user || null,
        isLiveBackend: true,
        data,
      }
    }
  } catch (err) {
    console.warn("Backend /api/officer/dashboard offline:", err.message)
  }

  return {
    success: false,
    welcome: null,
    isLiveBackend: false,
  }
}

/**
 * GET /api/admin/dashboard
 * Returns statistics, department counts, and recent complaints.
 */
export async function getAdminDashboard() {
  try {
    const res = await fetch(`${API_BASE}/admin/dashboard`, {
      method: "GET",
      headers: getAuthHeaders(),
      credentials: "include",
    })

    if (res.ok) {
      const data = await res.json()
      return {
        success: true,
        stats: data.stats || data.statistics || data.metrics || null,
        departments: data.departments || data.department_counts || null,
        recentComplaints: data.recent_complaints || data.recentComplaints || null,
        isLiveBackend: true,
        data,
      }
    }
  } catch (err) {
    console.warn("Backend /api/admin/dashboard offline:", err.message)
  }

  return {
    success: false,
    stats: null,
    departments: null,
    recentComplaints: null,
    isLiveBackend: false,
  }
}

export const dashboardService = {
  getCitizenDashboard,
  getOfficerDashboard,
  getAdminDashboard,
}
