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
 * Demo Mode is explicitly permitted ONLY when VITE_ENABLE_DEMO_AUTH="true" is configured.
 * Development mode (DEV/MODE=development) alone does NOT enable demo fallback.
 * Setting VITE_ENABLE_DEMO_AUTH="false" explicitly disables demo fallback under all conditions.
 */
export function isDemoAllowed() {
  if (_demoAllowedOverride !== null) return _demoAllowedOverride
  const envVal =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_ENABLE_DEMO_AUTH) ||
    (typeof process !== "undefined" && process.env?.VITE_ENABLE_DEMO_AUTH)
  return envVal === "true"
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
 * Normalizes a server-provided role string to lowercase standard format.
 * Returns null if role is not recognized as a valid municipal role.
 */
export function normalizeRole(role) {
  if (!role || typeof role !== "string") return null
  const cleaned = role.trim().toLowerCase()
  if (cleaned === "officer" || cleaned === "admin" || cleaned === "citizen") {
    return cleaned
  }
  return null
}

/**
 * Normalizes an authoritative user profile returned by the backend.
 * Safely extracts user attributes from nested or flat structures and normalizes the role.
 */
export function normalizeUserProfile(rawUser, fallbackEmail = "") {
  if (!rawUser || typeof rawUser !== "object") return null
  const source = rawUser.user || rawUser.profile || rawUser
  const role = normalizeRole(source.role || source.user_role || source.role_name)

  const email = (source.email || fallbackEmail || "").trim().toLowerCase()
  const name = source.name || source.full_name || source.display_name || (email ? email.split("@")[0] : "Authenticated User")
  const id = source.id || source.user_id || source.uuid || (email ? `usr-${email}` : `usr-${Date.now()}`)

  return {
    id,
    name,
    email,
    role, // strictly normalized ("officer", "admin", "citizen", or null)
    ward: source.ward || null,
    department: source.department || null,
    designation: source.designation || (role ? `${role.charAt(0).toUpperCase() + role.slice(1)} Officer` : null),
    badgeNumber: source.badgeNumber || source.badge_number || null,
    phone: source.phone || source.phone_number || null,
    initials:
      source.initials ||
      (name
        ? name
            .split(" ")
            .map((p) => p[0])
            .filter(Boolean)
            .slice(0, 2)
            .join("")
            .toUpperCase()
        : "CP"),
  }
}

/**
 * Fetches authoritative user profile from GET /api/auth/me using Bearer token.
 */
export async function fetchCurrentUser(token) {
  if (!token) return null
  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      credentials: "include",
    })
    if (!res.ok) return null
    const data = await res.json().catch(() => null)
    if (!data) return null
    return normalizeUserProfile(data)
  } catch {
    return null
  }
}

/**
 * Login user via backend API or fallback to verified demo accounts.
 */
export async function loginUser(email, password) {
  const cleanEmail = (email || "").trim().toLowerCase()
  // Keep email normalized with trim and lowercase.
  // Password MUST be sent exactly as entered - do not trim, lowercase, or mutate it.
  const rawPass = password != null ? String(password) : ""

  if (!cleanEmail || rawPass.length === 0) {
    throw new Error("Email and password are required.")
  }

  // 1. Attempt real backend authentication first
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Supports secure HttpOnly cookies
      body: JSON.stringify({ email: cleanEmail, password: rawPass }),
    })

    if (response.ok) {
      const data = await response.json()
      // Preserve JWT token according to backend contract
      const token = data.access_token || data.token || null

      // Check if authoritative user profile was provided directly in login response
      let authoritativeUser = null
      if (data.user && typeof data.user === "object") {
        authoritativeUser = normalizeUserProfile(data.user, cleanEmail)
      } else if (data.role || data.user_role) {
        authoritativeUser = normalizeUserProfile(data, cleanEmail)
      }

      // If user profile or valid role is missing, hydrate from GET /api/auth/me with Bearer token
      if ((!authoritativeUser || !authoritativeUser.role) && token) {
        const meUser = await fetchCurrentUser(token)
        if (meUser) {
          authoritativeUser = {
            ...(authoritativeUser || {}),
            ...meUser,
          }
        }
      }

      // If still missing full profile, initialize base unclassified object preserving known email
      if (!authoritativeUser) {
        authoritativeUser = {
          id: data.id || `usr-${cleanEmail}`,
          name: cleanEmail.split("@")[0],
          email: cleanEmail,
          role: null, // Unclassified until verified by server
        }
      }

      saveSession(authoritativeUser, false, token)
      return { user: authoritativeUser, isDemo: false, token }
    } else {
      // Handle all non-success HTTP responses (400, 401, 403, 404, 422, 500, etc.)
      const errData = await response.json().catch(() => ({}))
      const message =
        errData.detail ||
        errData.message ||
        (response.status === 401
          ? "Invalid credentials."
          : `Authentication failed (HTTP ${response.status}).`)
      const customErr = new Error(message)
      customErr.statusError = true
      customErr.status = response.status
      throw customErr
    }
  } catch (netErr) {
    // If it was any HTTP status error returned by the backend, NEVER fall through to demo!
    if (netErr.statusError) {
      throw netErr
    }

    // Network / connectivity failure:
    // Only fall through to demo accounts if:
    // 1. Demo mode is explicitly permitted (VITE_ENABLE_DEMO_AUTH="true")
    // 2. AND the email corresponds to a demo account or stored demo citizen
    const isDemoEmail =
      Object.values(DEMO_ACCOUNTS).some(acc => acc.email.toLowerCase() === cleanEmail) ||
      getStoredRegisteredCitizens().some(c => c.email.toLowerCase() === cleanEmail)

    if (!isDemoAllowed() || !isDemoEmail) {
      throw new Error(
        `Unable to connect to authentication server at ${API_BASE}. Please verify backend availability or network connection.`,
        { cause: netErr }
      )
    }
    // Proceed to demo validation below only for recognized demo accounts when explicitly allowed
  }

  // 2. Demo accounts validation (ONLY reached when demo mode is explicitly enabled AND matching a demo persona)
  if (!isDemoAllowed()) {
    throw new Error("Demo authentication is disabled in this environment.")
  }

  for (const [roleKey, account] of Object.entries(DEMO_ACCOUNTS)) {
    if (account.email.toLowerCase() === cleanEmail) {
      // Demo password convention: <role>123 or password123
      const validPass = `${roleKey}123`
      if (rawPass === validPass || rawPass === "password123" || rawPass === "admin123" || rawPass === "civicpulse123") {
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
    if (matchingCitizen.password === rawPass) {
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
  const rawPass = password != null ? String(password) : ""

  if (!cleanName || cleanName.length < 3) {
    throw new Error("Full name must be at least 3 characters.")
  }
  if (!cleanEmail || !cleanEmail.includes("@")) {
    throw new Error("A valid email address is required.")
  }
  if (!rawPass || rawPass.length < 6) {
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
        password: rawPass,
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
      customErr.status = response.status
      throw customErr
    }
  } catch (netErr) {
    // If backend returned an HTTP error, never fall through to demo!
    if (netErr.statusError) {
      throw netErr
    }
    // If Demo Mode is not allowed in this environment, NEVER fall back!
    if (!isDemoAllowed()) {
      throw new Error(
        `Registration service is currently unreachable at ${API_BASE}. Please verify your connection or try again later.`,
        { cause: netErr }
      )
    }
    // Network unavailable in demo environment: fall through to demo registration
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
    password: rawPass,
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
  fetchCurrentUser,
  normalizeRole,
  normalizeUserProfile,
}
