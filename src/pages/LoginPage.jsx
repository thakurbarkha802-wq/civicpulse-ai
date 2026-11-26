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
  Network,
  Activity,
  Layers,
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
    if (password === "" || password === undefined || password === null) {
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
    <div className="min-h-screen w-full bg-[#050505] text-[#F8FAFC] flex flex-col justify-between antialiased selection:bg-[#0D9488]/30 overflow-x-hidden">
      {/* Top Header Bar */}
      <header className="w-full border-b border-[#1A1A1A] bg-[#050505]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
          <CivicLogo showTagline={false} />
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D2926] border border-[#0D9488]/30 text-[#2DD4BF] text-[11px] font-semibold">
              <ShieldCheck className="size-3.5 text-[#14B8A6]" />
              <span>{t("auth.securePortal", "Municipal Access Gateway")}</span>
            </span>
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Main Split-Screen Section */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl border border-[#1F1F1F] bg-[#080808] overflow-hidden shadow-2xl">
          {/* Left Hero / Brand Identity Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1C1C1C] bg-[#0A0A0A] relative overflow-hidden">
            {/* Subtle civic-network ambient pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#14B8A6_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -top-24 -left-24 size-80 bg-[#0D9488]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Brand Narrative */}
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#121212] border border-[#1F1F1F] text-[11px] font-medium text-[#A1A1AA]">
                <ShieldCheck className="size-3.5 text-[#14B8A6]" />
                <span>CivicPulse AI Platform</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
                  Intelligent Civic Action &amp; Coordinated Governance
                </h1>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-md">
                  From individual citizen grievances to coordinated cross-department municipal dispatch. Connecting citizens, field inspectors, and administrators through unified incident intelligence.
                </p>
              </div>

              {/* Architectural Highlights */}
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#0D2926]/70 text-[#2DD4BF] border border-[#0D9488]/20 shrink-0 mt-0.5">
                    <UserCheck className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Citizen Public Reporting</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Public access to log grievances, track municipal repair status, and review verified photographic evidence.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#1F1608]/70 text-[#FBBF24] border border-[#F59E0B]/20 shrink-0 mt-0.5">
                    <ShieldAlert className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Provisioned Officer &amp; Admin Triage</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Multi-agency command with AI ripple cascade correlation and evidence certification guardrails.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Product Metadata */}
            <div className="relative z-10 pt-5 mt-6 border-t border-[#1C1C1C] flex items-center justify-between text-[11px] text-[#71717A]">
              <span>Municipal Operations Standard</span>
              <span className="font-mono text-[#A1A1AA]">v1.0.0</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#080808]">
            <div className="w-full max-w-md mx-auto space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {t("auth.loginTitle", "Sign in to CivicPulse AI")}
                </h2>
                <p className="text-xs text-[#A1A1AA]">
                  {t("auth.loginSubtitle", "Enter your credentials to access your municipal portal.")}
                </p>
              </div>

              {/* Error Banner */}
              {(error || authError) && (
                <div className="p-3.5 rounded-xl bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5] animate-in fade-in-0 duration-200">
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
                      className="pl-9 h-10 bg-[#121212] border-[#262626] text-xs text-[#F8FAFC] placeholder:text-[#52525B] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all rounded-lg"
                      autoComplete="email"
                      disabled={loading}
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
                      className="text-[11px] text-[#14B8A6] hover:text-[#2DD4BF] transition-colors"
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
                      placeholder="••••••••••••"
                      className="pl-9 pr-10 h-10 bg-[#121212] border-[#262626] text-xs text-[#F8FAFC] placeholder:text-[#52525B] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all rounded-lg"
                      autoComplete="current-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#F8FAFC] transition-colors p-0.5 focus:outline-hidden"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all cursor-pointer shadow-xs rounded-lg mt-2"
                >
                  {loading ? (
                    <>
                      <span className="size-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t("auth.signingIn", "Authenticating...")}</span>
                    </>
                  ) : (
                    <>
                      <span>{t("auth.signInBtn", "Sign In")}</span>
                      <ArrowRight className="size-3.5" />
                    </>
                  )}
                </Button>
              </form>

              {/* Citizen Registration Link */}
              <div className="pt-2 text-center text-xs text-[#A1A1AA]">
                <span>{t("auth.noAccountPrompt", "Don't have an account?")} </span>
                <Link to="/register" className="text-[#14B8A6] font-semibold hover:underline">
                  {t("auth.registerCitizenLink", "Create a Citizen Account")}
                </Link>
              </div>

              {/* Demo Mode Quick Access (Visually secondary utility for evaluators) */}
              {IS_DEMO_ALLOWED && (
                <div className="pt-3.5 border-t border-[#1A1A1A] space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#71717A]">
                    <span className="flex items-center gap-1.5 text-[11px]">
                      <Sparkles className="size-3 text-[#A1A1AA]" />
                      <span>{t("auth.demoTesterHeader", "Evaluation quick-fill:")}</span>
                    </span>
                    <span className="text-[10px] font-mono text-[#52525B]">Demo Sandbox</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleQuickDemo("citizen")}
                      className="px-2.5 py-1.5 rounded-lg bg-[#0F0F0F] hover:bg-[#141414] border border-[#1C1C1C] hover:border-[#2A2A2A] text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#A1A1AA] group-hover:text-[#F8FAFC]">Citizen</span>
                        <UserCheck className="size-3 text-[#71717A] group-hover:text-[#14B8A6]" />
                      </div>
                      <div className="text-[10px] text-[#52525B] truncate mt-0.5">Sarah J.</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickDemo("officer")}
                      className="px-2.5 py-1.5 rounded-lg bg-[#0F0F0F] hover:bg-[#141414] border border-[#1C1C1C] hover:border-[#2A2A2A] text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#A1A1AA] group-hover:text-[#F8FAFC]">Officer</span>
                        <ShieldAlert className="size-3 text-[#71717A] group-hover:text-[#F59E0B]" />
                      </div>
                      <div className="text-[10px] text-[#52525B] truncate mt-0.5">Elena R.</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickDemo("admin")}
                      className="px-2.5 py-1.5 rounded-lg bg-[#0F0F0F] hover:bg-[#141414] border border-[#1C1C1C] hover:border-[#2A2A2A] text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#A1A1AA] group-hover:text-[#F8FAFC]">Admin</span>
                        <Landmark className="size-3 text-[#71717A] group-hover:text-[#14B8A6]" />
                      </div>
                      <div className="text-[10px] text-[#52525B] truncate mt-0.5">Dr. Chen</div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="w-full border-t border-[#141414] py-3.5 text-center text-xs text-[#52525B]">
        <span>CivicPulse AI • Municipal Incident Intelligence &amp; Service Delivery Platform</span>
      </footer>
    </div>
  )
}
