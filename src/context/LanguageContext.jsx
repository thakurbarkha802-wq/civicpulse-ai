import { createContext, useContext, useState, useEffect, useMemo } from "react"
import { en } from "@/translations/en"
import { hi } from "@/translations/hi"

const STORAGE_KEY = "civicpulse_language"

const TRANSLATIONS = {
  en,
  hi,
}

// Canonical value mapping to translation dictionary keys
const STATUS_KEY_MAP = {
  Submitted: "submitted",
  "Under Review": "underReview",
  "In Progress": "inProgress",
  Pending: "pending",
  Resolved: "resolved",
  Escalated: "escalated",
  Reassigned: "reassigned",
  "Admin Certified": "adminCertified",
}

const SEVERITY_KEY_MAP = {
  Critical: "critical",
  High: "high",
  Medium: "medium",
  Low: "low",
}

const CATEGORY_KEY_MAP = {
  Roads: "roads",
  Water: "water",
  Electricity: "electricity",
  Sanitation: "sanitation",
  Drainage: "drainage",
  "Public Safety": "publicSafety",
  Other: "other",
  all: "all",
}

const DEPARTMENT_HI_MAP = {
  "Department of Roads & Structural Maintenance": "सड़क एवं संरचनात्मक रखरखाव विभाग",
  "Water Works & Hydrology Board": "जलापूर्ति एवं जल विज्ञान बोर्ड",
  "Municipal Electrical Grid Authority": "नगर निगम विद्युत ग्रिड प्राधिकरण",
  "Sanitation & Waste Management": "स्वच्छता एवं अपशिष्ट प्रबंधन",
  "Public Works & Flood Mitigation": "लोक निर्माण एवं बाढ़ शमन विभाग",
  "Municipal Public Safety & Traffic Bureau": "नगर निगम जन सुरक्षा एवं यातायात ब्यूरो",
  "General Municipal Services Desk": "सामान्य नगर निगम सेवा प्रकोष्ठ",
}

const WARD_HI_MAP = {
  "Ward 1 • North Hill": "वार्ड 1 • नॉर्थ हिल",
  "Ward 2 • Riverside Sector": "वार्ड 2 • रिवरसाइड सेक्टर",
  "Ward 3 • Greenwood East": "वार्ड 3 • ग्रीनवुड ईस्ट",
  "Ward 4 • Central District": "वार्ड 4 • सेंट्रल डिस्ट्रिक्ट",
  "Ward 5 • Industrial Belt": "वार्ड 5 • इंडस्ट्रियल बेल्ट",
  "Ward 6 • University Heights": "वार्ड 6 • यूनिवर्सिटी हाइट्स",
  "Ward 7 • North Transit Corridor": "वार्ड 7 • नॉर्थ ट्रांजिट कॉरिडोर",
  "Ward 8 • Harbor Promenade": "वार्ड 8 • हार्बर प्रोमेनेड",
  "Ward 9 • West End Commercial": "वार्ड 9 • वेस्ट एंड कमर्शियल",
  "Ward 10 • Southside Park": "वार्ड 10 • साउथसाइड पार्क",
  "Ward 11 • Highland Ridge": "वार्ड 11 • हाइलैंड रिज",
  "Ward 12 • Metro Airport Zone": "वार्ड 12 • मेट्रो एयरपोर्ट ज़ोन",
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (typeof window === "undefined") return "en"
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored === "hi" ? "hi" : "en"
    } catch {
      return "en"
    }
  })

  const setLanguage = (lang) => {
    const valid = lang === "hi" ? "hi" : "en"
    setLanguageState(valid)
    try {
      localStorage.setItem(STORAGE_KEY, valid)
    } catch (e) {
      console.warn("Could not persist language to localStorage:", e)
    }
  }

  // Sync HTML lang attribute
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language
    }
  }, [language])

  // Nested property lookup
  const t = useMemo(() => {
    return (path, fallback = "") => {
      if (!path) return fallback
      const dict = TRANSLATIONS[language] || TRANSLATIONS.en
      const fallbackDict = TRANSLATIONS.en

      const parts = path.split(".")
      let current = dict
      for (const part of parts) {
        if (current && typeof current === "object" && part in current) {
          current = current[part]
        } else {
          current = undefined
          break
        }
      }

      if (current !== undefined && typeof current === "string") {
        return current
      }

      // Try fallback to English dictionary
      let fallbackCurrent = fallbackDict
      for (const part of parts) {
        if (fallbackCurrent && typeof fallbackCurrent === "object" && part in fallbackCurrent) {
          fallbackCurrent = fallbackCurrent[part]
        } else {
          fallbackCurrent = undefined
          break
        }
      }

      return fallbackCurrent !== undefined && typeof fallbackCurrent === "string"
        ? fallbackCurrent
        : fallback || path
    }
  }, [language])

  // Helper translations for standard domain values
  const tStatus = useMemo(() => {
    return (status) => {
      if (!status) return ""
      const key = STATUS_KEY_MAP[status]
      return key ? t(`status.${key}`, status) : status
    }
  }, [t])

  const tCategory = useMemo(() => {
    return (cat) => {
      if (!cat) return ""
      const key = CATEGORY_KEY_MAP[cat]
      return key ? t(`categories.${key}`, cat) : cat
    }
  }, [t])

  const tPriority = useMemo(() => {
    return (prio) => {
      if (!prio) return ""
      const key = SEVERITY_KEY_MAP[prio]
      return key ? t(`status.${key}`, prio) : prio
    }
  }, [t])

  const tWard = useMemo(() => {
    return (ward) => {
      if (!ward) return ""
      if (language === "hi" && WARD_HI_MAP[ward]) {
        return WARD_HI_MAP[ward]
      }
      return ward
    }
  }, [language])

  const tDepartment = useMemo(() => {
    return (dept) => {
      if (!dept) return ""
      if (language === "hi" && DEPARTMENT_HI_MAP[dept]) {
        return DEPARTMENT_HI_MAP[dept]
      }
      return dept
    }
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isHindi: language === "hi",
      t,
      tStatus,
      tCategory,
      tPriority,
      tWard,
      tDepartment,
    }),
    [language, t, tStatus, tCategory, tPriority, tWard, tDepartment]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

