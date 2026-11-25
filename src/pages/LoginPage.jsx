import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  UserCheck,
  ShieldAlert,
  Landmark,
  Sparkles,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CivicLogo } from "@/components/layout/CivicLogo"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"
import { DEMO_ACCOUNTS, IS_DEMO_ALLOWED } from "@/services/authService"

export function LoginPage() {
  const { login, authError } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Destination from redirect or role default
  const from = location.state?.from?.pathname

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!email.trim()) {
      setError(t("auth.errEmailRequired", "Email address is required."))
      return
    }
    if (!password.trim()) {
      setError(t("auth.errPassRequired", "Password is required."))
      return
    }

    setLoading(true)
    try {
      const { defaultRoute } = await login(email, password)
      const destination = from && from !== "/login" ? from : defaultRoute
      navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message || t("auth.errInvalidCredentials", "Invalid credentials."))
    } finally {
      setLoading(false)
    }
  }

  // Quick fill for hackathon demo testing
  const handleQuickDemo = (roleKey) => {
    const account = DEMO_ACCOUNTS[roleKey]
    if (account) {
      setEmail(account.email)
      setPassword(`${roleKey}123`)
      setError("")
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#F8FAFC] flex flex-col justify-between p-4 sm:p-6 md:p-8 antialiased selection:bg-[#0D9488]/30">
      {/* Top Header Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <CivicLogo showTagline={false} />
        <LanguageSelector />
      </header>

      {/* Center Auth Card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <div className="bg-[#101010] border border-[#222222] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-1.5 text-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0D2926] border border-[#0D9488]/40 text-[#2DD4BF] text-[11px] font-semibold mb-1">
              <ShieldCheck className="size-3.5" />
              <span>{t("auth.securePortal", "Municipal Access Gateway")}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {t("auth.loginTitle", "Sign in to CivicPulse AI")}
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              {t("auth.loginSubtitle", "Enter your credentials to access your municipal portal.")}
            </p>
          </div>

          {/* Error Banner */}
          {(error || authError) && (
            <div className="p-3 rounded-lg bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5]">
              <AlertCircle className="size-4 shrink-0 text-[#EF4444] mt-0.5" />
              <span className="leading-relaxed">{error || authError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.emailLabel", "Email Address")}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@civicpulse.org"
                  className="pl-9 h-10 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#A1A1AA]">
                  {t("auth.passwordLabel", "Password")}
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] text-[#14B8A6] hover:underline"
                >
                  {t("auth.forgotPasswordLink", "Forgot password?")}
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-9 pr-10 h-10 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#A1A1AA]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-10 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all shadow-md mt-2"
            >
              {loading ? (
                <span>{t("auth.signingIn", "Authenticating...")}</span>
              ) : (
                <>
                  <span>{t("auth.signInBtn", "Sign in to Portal")}</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          {/* Citizen Registration Link */}
          <div className="pt-2 text-center text-xs text-[#A1A1AA] border-t border-[#1C1C1C]">
            <span>{t("auth.noAccountPrompt", "Don't have an account?")} </span>
            <Link to="/register" className="text-[#14B8A6] font-semibold hover:underline">
              {t("auth.registerCitizenLink", "Register as Citizen")}
            </Link>
          </div>

          {/* Quick Demo Switcher for Hackathon Judges & Evaluation */}
          {IS_DEMO_ALLOWED ? (
            <div className="pt-4 border-t border-[#222222] space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F59E0B] uppercase tracking-wider">
                  <Sparkles className="size-3 text-[#F59E0B]" />
                  <span>{t("auth.quickDemoHeader", "Hackathon Demo Quick Login")}</span>
                </div>
                <span className="text-[10px] text-[#A1A1AA] font-mono bg-[#1C1C1C] px-1.5 py-0.5 rounded border border-[#292929]">
                  Sandbox
                </span>
              </div>
              <p className="text-[10.5px] text-[#71717A] leading-relaxed">
                {t("auth.demoDisclaimer", "For hackathon evaluation & offline judging only. Bypasses live municipal backend.")}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo("citizen")}
                  className="p-2 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#222222] hover:border-[#0D9488]/40 text-left transition-all group"
                >
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#F8FAFC]">
                    <UserCheck className="size-3 text-[#14B8A6]" />
                    <span>Citizen</span>
                  </div>
                  <div className="text-[10px] text-[#71717A] truncate">Sarah J.</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo("officer")}
                  className="p-2 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#222222] hover:border-[#0D9488]/40 text-left transition-all group"
                >
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#F8FAFC]">
                    <ShieldAlert className="size-3 text-[#F59E0B]" />
                    <span>Officer</span>
                  </div>
                  <div className="text-[10px] text-[#71717A] truncate">Elena R.</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo("admin")}
                  className="p-2 rounded-lg bg-[#141414] hover:bg-[#1C1C1C] border border-[#222222] hover:border-[#0D9488]/40 text-left transition-all group"
                >
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#F8FAFC]">
                    <Landmark className="size-3 text-[#14B8A6]" />
                    <span>Admin</span>
                  </div>
                  <div className="text-[10px] text-[#71717A] truncate">Dr. Maya</div>
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-4 border-t border-[#222222] text-center text-[11px] text-[#71717A]">
              {t("auth.demoDisabledInProd", "Demo mode is disabled in production builds.")}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-2 text-center text-xs text-[#71717A]">
        CivicPulse AI • {t("brand.tagline", "From Individual Complaints to Intelligent Civic Action")}
      </footer>
    </div>
  )
}
