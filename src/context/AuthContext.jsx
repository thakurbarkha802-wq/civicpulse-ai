/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react"
import {
  loginUser,
  registerCitizen,
  requestPasswordReset,
  getSavedSession,
  saveSession,
  clearSession,
  fetchCurrentUser,
  DEMO_ACCOUNTS,
} from "@/services/authService"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  // Initialize session from storage and re-hydrate if token exists but role is missing
  useEffect(() => {
    let isMounted = true
    const initSession = async () => {
      try {
        const { user: savedUser, isDemo, token } = getSavedSession()
        if (isMounted) {
          setUser(savedUser)
          setIsDemoMode(isDemo)
        }

        // If real authenticated session has token but role is missing or unverified, hydrate from /api/auth/me
        if (!isDemo && token && (!savedUser || !savedUser.role)) {
          const freshProfile = await fetchCurrentUser(token)
          if (isMounted && freshProfile && freshProfile.role) {
            const mergedUser = {
              ...(savedUser || {}),
              ...freshProfile,
            }
            setUser(mergedUser)
            saveSession(mergedUser, false, token)
          }
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    initSession()
    return () => {
      isMounted = false
    }
  }, [])

  const getDefaultRouteForRole = useCallback((role) => {
    switch (role) {
      case "citizen":
        return "/citizen"
      case "officer":
        return "/officer"
      case "admin":
        return "/admin"
      default:
        return "/"
    }
  }, [])

  const login = useCallback(async (email, password) => {
    setAuthError(null)
    setLoading(true)
    try {
      const { user: authUser, isDemo } = await loginUser(email, password)
      setUser(authUser)
      setIsDemoMode(isDemo)
      return { success: true, user: authUser, defaultRoute: getDefaultRouteForRole(authUser.role) }
    } catch (err) {
      setAuthError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [getDefaultRouteForRole])

  const register = useCallback(async (formData) => {
    setAuthError(null)
    setLoading(true)
    try {
      // Citizen self-registration only
      const { user: authUser, isDemo } = await registerCitizen(formData)
      setUser(authUser)
      setIsDemoMode(isDemo)
      return { success: true, user: authUser, defaultRoute: "/citizen" }
    } catch (err) {
      setAuthError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const forgotPassword = useCallback(async (email) => {
    return await requestPasswordReset(email)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
    setIsDemoMode(false)
  }, [])

  // Explicit demo role switch for evaluation/judging only
  const switchDemoRole = useCallback((role) => {
    if (DEMO_ACCOUNTS[role]) {
      const account = DEMO_ACCOUNTS[role]
      saveSession(account, true)
      setUser(account)
      setIsDemoMode(true)
      return getDefaultRouteForRole(account.role)
    }
    return "/"
  }, [getDefaultRouteForRole])

  const roleHelpers = useMemo(() => {
    const role = user?.role?.toLowerCase()
    return {
      isCitizen: role === "citizen",
      isOfficer: role === "officer",
      isAdmin: role === "admin",
      hasRole: (allowedRoles) => {
        if (!user || !user.role) return false
        if (!Array.isArray(allowedRoles)) return user.role.toLowerCase() === allowedRoles.toLowerCase()
        return allowedRoles.map(r => r.toLowerCase()).includes(user.role.toLowerCase())
      },
    }
  }, [user])

  const value = useMemo(
    () => ({
      user,
      loading,
      isDemoMode,
      authError,
      login,
      register,
      forgotPassword,
      logout,
      switchDemoRole,
      getDefaultRouteForRole,
      ...roleHelpers,
    }),
    [user, loading, isDemoMode, authError, login, register, forgotPassword, logout, switchDemoRole, getDefaultRouteForRole, roleHelpers]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
