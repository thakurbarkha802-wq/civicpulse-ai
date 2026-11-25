/**
 * CivicPulse AI — Authentication Service
 *
 * Implements real HTTP communication with backend auth endpoints when available
 * with seamless, clearly-labelled fallback to verified demo credentials for hackathon evaluation.
 */

const API_BASE = import.meta.env?.VITE_API_URL || "/api"
const STORAGE_KEY_USER = "civicpulse_auth_user_v1"
const STORAGE_KEY_DEMO = "civicpulse_demo_mode_v1"
const STORAGE_KEY_TOKEN = "civicpulse_auth_token_v1"

let _demoAllowedOverride = null

/**
 * Returns whether Demo Mode is permitted in the current environment.
 * Demo Mode is explicitly permitted ONLY in development environments or when
 * VITE_ENABLE_DEMO_AUTH="true" is deliberately configured.
 * In strict production builds, silent fallback to demo accounts is completely disabled.
 */
export function isDemoAllowed() {
  if (_demoAllowedOverride !== null) return _demoAllowedOverride
  return Boolean(
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_ENABLE_DEMO_AUTH === "true") ||
    (typeof import.meta !== "undefined" && (import.meta.env?.MODE === "development" || import.meta.env?.DEV)) ||
    (typeof process !== "undefined" && process.env?.VITE_ENABLE_DEMO_AUTH === "true") ||
    (typeof process !== "undefined" && process.env?.NODE_ENV !== "production")
  )
}

/**
 * Allows unit/security tests to explicitly toggle demo mode permission.
 */
export function setDemoAllowedForTesting(override) {
  _demoAllowedOverride = override
}

export const IS_DEMO_ALLOWED = isDemoAllowed()

// Verified default demonstration accounts for the three municipal personas
export const DEMO_ACCOUNTS = {
  citizen: {
    id: "usr-cit-01",
    name: "Sarah Jenkins",
    email: "citizen@civicpulse.org",
    role: "citizen",
    ward: "Ward 4 • Central District",
    phone: "+91 98765 43210",
    designation: "Citizen Resident",
    initials: "SJ",
  },
  officer: {
    id: "usr-off-01",
    name: "Officer Elena Ramos",
    email: "officer@civicpulse.org",
    role: "officer",
    badgeNumber: "OP-4412",
    department: "Municipal Investigation & Dispatch Bureau",
    designation: "Senior Triage Officer",
    initials: "ER",
  },
  admin: {
    id: "usr-adm-01",
    name: "Dr. Maya Chen",
    email: "admin@civicpulse.org",
    role: "admin",
    designation: "Chief Municipal Administrator",
    department: "Executive Governance & Coordination",
    initials: "MC",
  },
}

export const ROLE_DEFAULT_ROUTES = {
  citizen: "/citizen",
  officer: "/officer",
  admin: "/admin",
}

/**
 * Checks whether backend is configured and reachable.
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`, { method: "GET" })
    return res.ok
  } catch {
    return false
  }
}

/**
 * Login user via backend API or fallback to verified demo accounts.
 */
export async function loginUser(email, password) {
  const cleanEmail = (email || "").trim().toLowerCase()
  const cleanPass = (password || "").trim()

  if (!cleanEmail || !cleanPass) {
    throw new Error("Email and password are required.")
  }

  // 1. Attempt real backend authentication first if available
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Supports secure HttpOnly cookies
      body: JSON.stringify({ email: cleanEmail, password: cleanPass }),
    })

    if (response.ok) {
      const data = await response.json()
      const user = data.user || data
      // Preserve JWT token according to backend contract
      const token = data.access_token || data.token || null
      saveSession(user, false, token)
      return { user, isDemo: false, token }
    } else if (response.status === 401 || response.status === 403) {
      const err = await response.json().catch(() => ({}))
      const customErr = new Error(err.detail || err.message || "Invalid credentials.")
      customErr.statusError = true
      throw customErr
    }
  } catch (netErr) {
    // If it was a real 401/403 status error from backend, rethrow it
    if (netErr.statusError) {
      throw netErr
    }
    // If Demo Mode is not allowed in this environment (e.g. production), NEVER fall back!
    if (!isDemoAllowed()) {
      throw new Error(
        "Authentication service is currently unreachable. Please check your network connection or contact municipal IT support.",
        { cause: netErr }
      )
    }
    // Network unavailable in dev/demo environment: proceed with demo validation below
  }

  // 2. Demo accounts validation (ONLY permitted if isDemoAllowed() is true)
  if (!isDemoAllowed()) {
    throw new Error("Demo authentication is disabled in this environment.")
  }

  for (const [roleKey, account] of Object.entries(DEMO_ACCOUNTS)) {
    if (account.email.toLowerCase() === cleanEmail) {
      // Demo password convention: <role>123 or password123
      const validPass = `${roleKey}123`
      if (cleanPass === validPass || cleanPass === "password123" || cleanPass === "admin123" || cleanPass === "civicpulse123") {
        saveSession(account, true)
        return { user: account, isDemo: true }
      } else {
        throw new Error("Invalid password for demo account. Use: " + validPass)
      }
    }
  }

  // Check if a registered citizen is stored in demo storage
  const registeredCitizens = getStoredRegisteredCitizens()
  const matchingCitizen = registeredCitizens.find(c => c.email.toLowerCase() === cleanEmail)
  if (matchingCitizen) {
    if (matchingCitizen.password === cleanPass) {
      const { password: _, ...safeUser } = matchingCitizen
      saveSession(safeUser, true)
      return { user: safeUser, isDemo: true }
    } else {
      throw new Error("Invalid password.")
    }
  }

  throw new Error("Account not found. For testing, use citizen@civicpulse.org, officer@civicpulse.org, or admin@civicpulse.org")
}

/**
 * Citizen public registration.
 * STRICT RULE: Only citizen accounts may be self-registered. Officer and Admin are never allowed.
 */
export async function registerCitizen({ name, email, phone, password }) {
  const cleanName = (name || "").trim()
  const cleanEmail = (email || "").trim().toLowerCase()
  const cleanPass = (password || "").trim()

  if (!cleanName || cleanName.length < 3) {
    throw new Error("Full name must be at least 3 characters.")
  }
  if (!cleanEmail || !cleanEmail.includes("@")) {
    throw new Error("A valid email address is required.")
  }
  if (!cleanPass || cleanPass.length < 6) {
    throw new Error("Password must be at least 6 characters.")
  }

  // Attempt real backend registration
  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        phone: phone ? phone.trim() : null,
        password: cleanPass,
        role: "citizen", // Explicitly lock role to citizen
      }),
    })

    if (response.ok) {
      const data = await response.json()
      const user = data.user || data
      const token = data.access_token || data.token || null
      saveSession(user, false, token)
      return { user, isDemo: false, token }
    } else {
      const err = await response.json().catch(() => ({}))
      const customErr = new Error(err.detail || err.message || "Registration failed on server.")
      customErr.statusError = true
      throw customErr
    }
  } catch (netErr) {
    // If backend returned a specific HTTP error (e.g. duplicate email), rethrow
    if (netErr.statusError) {
      throw netErr
    }
    // If Demo Mode is not allowed in this environment, NEVER fall back!
    if (!isDemoAllowed()) {
      throw new Error(
        "Registration service is currently unreachable. Please verify your connection or try again later.",
        { cause: netErr }
      )
    }
    // Network unavailable in dev/demo environment: fall through to demo registration
  }

  if (!isDemoAllowed()) {
    throw new Error("Demo registration is disabled in this environment.")
  }

  // Fallback / Demo self-registration
  const registeredCitizens = getStoredRegisteredCitizens()
  if (registeredCitizens.some(c => c.email.toLowerCase() === cleanEmail) ||
      Object.values(DEMO_ACCOUNTS).some(a => a.email.toLowerCase() === cleanEmail)) {
    throw new Error("An account with this email address already exists.")
  }

  const initials = cleanName
    .split(" ")
    .map(p => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "CZ"

  const newCitizen = {
    id: `usr-cit-${Date.now().toString().slice(-4)}`,
    name: cleanName,
    email: cleanEmail,
    role: "citizen", // GUARANTEED CITIZEN ROLE ONLY
    phone: phone ? phone.trim() : null,
    ward: "Ward 4 • Central District",
    designation: "Citizen Resident",
    initials,
    password: cleanPass,
  }

  registeredCitizens.push(newCitizen)
  try {
    localStorage.setItem("civicpulse_registered_citizens_v1", JSON.stringify(registeredCitizens))
  } catch (err) {
    console.warn("Could not persist registered citizen:", err)
  }

  const { password: _, ...safeUser } = newCitizen
  saveSession(safeUser, true)
  return { user: safeUser, isDemo: true }
}

/**
 * Password reset request.
 */
export async function requestPasswordReset(email) {
  const cleanEmail = (email || "").trim().toLowerCase()
  if (!cleanEmail || !cleanEmail.includes("@")) {
    throw new Error("Please provide a valid email address.")
  }

  try {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: cleanEmail }),
    })
    if (res.ok) {
      return { success: true, message: "Password reset instructions sent to your email." }
    }
  } catch {
    void 0
  }

  if (!isDemoAllowed()) {
    throw new Error("Password recovery service is currently unreachable.")
  }

  // Demonstration response
  return {
    success: true,
    message: `Demonstration Mode: If ${cleanEmail} is registered, a password reset link has been dispatched to municipal mail.`,
  }
}

/**
 * Retrieves the currently active user session from storage or backend.
 * Unauthenticated visitors remain unauthenticated. Never defaults silently to admin.
 */
export function getSavedSession() {
  if (typeof window === "undefined") return { user: null, isDemo: false, token: null }
  try {
    const rawUser = localStorage.getItem(STORAGE_KEY_USER)
    const isDemo = localStorage.getItem(STORAGE_KEY_DEMO) === "true"
    const token = localStorage.getItem(STORAGE_KEY_TOKEN) || null
    if (!rawUser) {
      return { user: null, isDemo: false, token: null }
    }
    const user = JSON.parse(rawUser)
    return { user, isDemo, token }
  } catch {
    return { user: null, isDemo: false, token: null }
  }
}

/**
 * Saves user session.
 */
export function saveSession(user, isDemo = false, token = null) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user))
    localStorage.setItem(STORAGE_KEY_DEMO, isDemo ? "true" : "false")
    if (token) {
      localStorage.setItem(STORAGE_KEY_TOKEN, token)
    } else {
      localStorage.removeItem(STORAGE_KEY_TOKEN)
    }
  } catch (err) {
    console.warn("Could not save auth session:", err)
  }
}

/**
 * Clears user session.
 */
export function clearSession() {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(STORAGE_KEY_USER)
    localStorage.removeItem(STORAGE_KEY_DEMO)
    localStorage.removeItem(STORAGE_KEY_TOKEN)
  } catch (err) {
    console.warn("Could not clear auth session:", err)
  }
}

/**
 * Returns the stored JWT token, if any.
 */
export function getAuthToken() {
  if (typeof window === "undefined") return null
  return localStorage.getItem(STORAGE_KEY_TOKEN) || null
}

function getStoredRegisteredCitizens() {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem("civicpulse_registered_citizens_v1")
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const authService = {
  login: loginUser,
  register: registerCitizen,
  forgotPassword: requestPasswordReset,
  getStoredSession: getSavedSession,
  saveStoredSession: saveSession,
  clearStoredSession: clearSession,
  getAuthToken,
  isDemoAllowed,
  setDemoAllowedForTesting,
}
