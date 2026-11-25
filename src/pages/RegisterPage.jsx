import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Info,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CivicLogo } from "@/components/layout/CivicLogo"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"

export function RegisterPage() {
  const { register } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError(t("auth.errNameRequired", "Full name is required."))
      return
    }
    if (!email.trim() || !email.includes("@")) {
      setError(t("auth.errEmailValid", "A valid email address is required."))
      return
    }
    if (!password || password.length < 6) {
      setError(t("auth.errPassMin", "Password must be at least 6 characters."))
      return
    }
    if (password !== confirmPassword) {
      setError(t("auth.errPassMatch", "Passwords do not match."))
      return
    }

    setLoading(true)
    try {
      // Role is guaranteed Citizen
      await register({ name, email, phone, password })
      navigate("/citizen", { replace: true })
    } catch (err) {
      setError(err.message || t("auth.errRegisterFailed", "Registration failed."))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#F8FAFC] flex flex-col justify-between p-4 sm:p-6 md:p-8 antialiased selection:bg-[#0D9488]/30">
      {/* Top Header Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <CivicLogo showTagline={false} />
        <LanguageSelector />
      </header>

      {/* Center Registration Card */}
      <main className="w-full max-w-md mx-auto my-auto py-6">
        <div className="bg-[#101010] border border-[#222222] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
          <div className="space-y-1.5 text-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0D2926] border border-[#0D9488]/40 text-[#2DD4BF] text-[11px] font-semibold mb-1">
              <ShieldCheck className="size-3.5" />
              <span>{t("auth.citizenPortalReg", "Citizen Public Registration")}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {t("auth.registerTitle", "Create Citizen Account")}
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              {t("auth.registerSubtitle", "Register to submit grievances, track field progress, and view verified repair evidence.")}
            </p>
          </div>

          {/* Strict Role Policy Notice */}
          <div className="p-3 rounded-lg bg-[#0F1E1C] border border-[#0D9488]/30 flex items-start gap-2.5 text-xs text-[#2DD4BF]">
            <Info className="size-4 shrink-0 text-[#14B8A6] mt-0.5" />
            <span className="leading-snug">
              {t("auth.citizenOnlyNotice", "Notice: Only citizen accounts may self-register publicly. Municipal Officer and Admin accounts are provisioned exclusively by municipal administration.")}
            </span>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-3 rounded-lg bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5]">
              <AlertCircle className="size-4 shrink-0 text-[#EF4444] mt-0.5" />
              <span className="leading-relaxed">{error}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.fullNameLabel", "Full Name *")}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="pl-9 h-9.5 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.emailLabel", "Email Address *")}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="citizen@example.com"
                  className="pl-9 h-9.5 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.phoneLabel", "Mobile Number (Optional)")}
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="pl-9 h-9.5 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.passwordLabel", "Password * (Min 6 characters)")}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-9 pr-10 h-9.5 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="new-password"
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

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#A1A1AA] block">
                {t("auth.confirmPasswordLabel", "Confirm Password *")}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-9 h-9.5 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                  autoComplete="new-password"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-10 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all shadow-md mt-3"
            >
              {loading ? (
                <span>{t("auth.creatingAccount", "Registering Account...")}</span>
              ) : (
                <>
                  <span>{t("auth.registerBtn", "Register as Citizen")}</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          {/* Already have account link */}
          <div className="pt-2 text-center text-xs text-[#A1A1AA] border-t border-[#1C1C1C]">
            <span>{t("auth.alreadyRegisteredPrompt", "Already registered?")} </span>
            <Link to="/login" className="text-[#14B8A6] font-semibold hover:underline">
              {t("auth.signInLink", "Sign in to your account")}
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-2 text-center text-xs text-[#71717A]">
        CivicPulse AI • {t("brand.tagline", "From Individual Complaints to Intelligent Civic Action")}
      </footer>
    </div>
  )
}
