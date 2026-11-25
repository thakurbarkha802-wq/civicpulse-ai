/**
 * CivicPulse AI - Unified Complaint Data & Client-Side Mock Storage Service
 * Shared by Citizen Portal, Municipal Officer Dashboard, and Executive Overview.
 * Clearly marked as mock data for frontend demonstration.
 */

export const CITIZEN_CATEGORIES = [
  "Roads",
  "Water",
  "Electricity",
  "Sanitation",
  "Drainage",
  "Public Safety",
  "Other",
]

export const CITIZEN_WARDS = [
  "Ward 1 • North Hill",
  "Ward 2 • Riverside Sector",
  "Ward 3 • Greenwood East",
  "Ward 4 • Central District",
  "Ward 5 • Industrial Belt",
  "Ward 6 • University Heights",
  "Ward 7 • North Transit Corridor",
  "Ward 8 • Harbor Promenade",
  "Ward 9 • West End Commercial",
  "Ward 10 • Southside Park",
  "Ward 11 • Highland Ridge",
  "Ward 12 • Metro Airport Zone",
]

export const CITIZEN_STATUSES = [
  "Submitted",
  "Under Review",
  "In Progress",
  "Resolved",
]

export const CITIZEN_SEVERITIES = ["Critical", "High", "Medium", "Low"]

const INITIAL_CITIZEN_COMPLAINTS = [
  {
    id: "CP-CIT-2026-9041",
    title: "Deep asphalt pothole and exposed aggregate at Oak St intersection",
    category: "Roads",
    status: "In Progress",
    ward: "Ward 4 • Central District",
    locationAddress: "Oak Street & 4th Avenue, outside Community Library",
    submittedDate: "Nov 21, 2026",
    assignedDepartment: "Department of Roads & Structural Maintenance",
    priority: "High",
    fieldInspectionRequired: true,
    description:
      "A large pothole approximately 2 feet wide and 4 inches deep has developed right at the pedestrian crossing. Bicycles and scooters are swerving into oncoming traffic to avoid it, creating an immediate safety hazard.",
    photoUrl: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&auto=format&fit=crop&q=80",
    resolutionEvidence: null,
    officerNotes: [
      {
        date: "Nov 22, 2026 • 07:50 AM",
        officer: "Officer Elena Ramos",
        note: "Initial triage completed. Correlated with adjacent water main report in demo scenario. Road crew assigned in scheduled queue.",
      },
    ],
    timeline: [
      {
        step: "Submitted",
        date: "Nov 21, 2026 • 09:14 AM",
        notes: "Grievance received via Citizen Web Portal and assigned tracking ID CP-CIT-2026-9041.",
      },
      {
        step: "Under Review",
        date: "Nov 21, 2026 • 10:30 AM",
        notes: "Automated triage classified severity as High Priority. Sent to Ward 4 field queue.",
      },
      {
        step: "In Progress",
        date: "Nov 22, 2026 • 08:00 AM",
        notes: "Road Repair Crew Unit 07 scheduled for asphalt hot-mix patching and sub-base reinforcement.",
      },
    ],
    aiRelatedComplaints: [
      {
        id: "CP-2026-4891",
        title: "High-pressure potable line breach under Oak St",
        sector: "Water Works",
        heuristicScore: 92,
        proximity: "45m away",
        timeDelta: "Within 2h of road fault",
        recurrence: "2nd pavement incident this month",
        categoryLink: "Underground hydraulic erosion undermining asphalt sub-base",
        widerImpact: "Risk of sinkhole collapse impacting Bus Route 14/22 and storm sewer culvert",
        verificationStatus: "verified",
        verifiedBy: "Simulated Model Scenario",
        verificationNote: "Hypothetical Scenario Narrative: Simulated correlation modeling potential water main sub-base wash-out. Not attributed to a real officer or live acoustic sensor.",
      },
      {
        id: "CP-CIT-2026-8842",
        title: "Main line potable water seepage on sidewalk",
        sector: "Water Works",
        heuristicScore: 84,
        proximity: "120m away",
        timeDelta: "Reported 24h later",
        recurrence: "Downstream on same feeder branch",
        categoryLink: "Shared 12-inch cast iron distribution main",
        widerImpact: "Sidewalk ice hazard during cold nights",
        verificationStatus: "unreviewed",
        verifiedBy: null,
        verificationNote: null,
      },
    ],
  },
  {
    id: "CP-CIT-2026-8842",
    title: "Main line potable water seepage pooling continuously on sidewalk",
    category: "Water",
    status: "Under Review",
    ward: "Ward 4 • Central District",
    locationAddress: "142 Elm Avenue, outside City Bakery",
    submittedDate: "Nov 22, 2026",
    assignedDepartment: "Water Works & Hydrology Board",
    priority: "Critical",
    fieldInspectionRequired: true,
    description:
      "Clean drinking water is steadily bubbling up through the concrete expansion joint on the sidewalk. It has been running nonstop for over 24 hours, washing sediment into the storm drain and creating a slippery walking path.",
    photoUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80",
    resolutionEvidence: null,
    officerNotes: [
      {
        date: "Nov 22, 2026 • 08:30 AM",
        officer: "Officer Elena Ramos",
        note: "Elevated to Critical. Flow rate estimated at 35 gallons/minute. Linked to adjacent sub-surface reports in demo scenario.",
      },
    ],
    timeline: [
      {
        step: "Submitted",
        date: "Nov 22, 2026 • 07:45 AM",
        notes: "Citizen report logged with attached photo evidence.",
      },
      {
        step: "Under Review",
        date: "Nov 22, 2026 • 08:15 AM",
        notes: "Cross-referenced with adjacent utility report in demo scenario.",
      },
    ],
    aiRelatedComplaints: [
      {
        id: "CP-CIT-2026-9041",
        title: "Pothole on Oak St crossing",
        sector: "Roads",
        heuristicScore: 88,
        proximity: "120m away",
        timeDelta: "Concurrent 24h window",
        recurrence: "Repeated ground saturation pattern",
        categoryLink: "Hydraulic backpressure along Elm-Oak corridor",
        widerImpact: "Pedestrian slip risk and commercial storefront water infiltration",
        verificationStatus: "further_investigation",
        verifiedBy: "Officer Elena Ramos",
        verificationNote: "Need dye test to confirm if sidewalk seepage shares same rupture line as Oak St pothole.",
      },
    ],
  },
  {
    id: "CP-CIT-2026-8715",
    title: "Streetlight cluster dark for three consecutive nights",
    category: "Electricity",
    status: "Submitted",
    ward: "Ward 7 • North Transit Corridor",
    locationAddress: "Corner of Maple Road and 11th Street",
    submittedDate: "Nov 23, 2026",
    assignedDepartment: "Municipal Electrical Grid Authority",
    priority: "Medium",
    fieldInspectionRequired: false,
    description:
      "Three consecutive high-mast LED fixtures along Maple Road fail to illuminate at dusk, plunging the bus stop area and pedestrian island into total darkness.",
    photoUrl: null,
    resolutionEvidence: null,
    officerNotes: [],
    timeline: [
      {
        step: "Submitted",
        date: "Nov 23, 2026 • 06:20 PM",
        notes: "Grievance queued for automated circuit diagnostics.",
      },
    ],
    aiRelatedComplaints: [
      {
        id: "CP-2026-4877",
        title: "Substation voltage instability on Ward 9 feeder",
        sector: "Power & Grid",
        heuristicScore: 68,
        proximity: "850m away",
        timeDelta: "Same evening phase failure",
        recurrence: "Phase B voltage dip recorded at 6:15 PM",
        categoryLink: "Shared feeder substation transformer bank",
        widerImpact: "Reduced visibility for evening bus boarding",
        verificationStatus: "unreviewed",
        verifiedBy: null,
        verificationNote: null,
      },
    ],
  },
  {
    id: "CP-CIT-2026-8509",
    title: "Stormwater culvert heavily silted with gravel and tree debris",
    category: "Drainage",
    status: "Resolved",
    ward: "Ward 2 • Riverside Sector",
    locationAddress: "Riverside Drive, adjacent to North Pedestrian Bridge",
    submittedDate: "Nov 18, 2026",
    assignedDepartment: "Public Works & Flood Mitigation",
    priority: "High",
    fieldInspectionRequired: true,
    description:
      "Culvert mouth was completely clogged by silt deposits and fallen tree limbs from recent storms, causing water to back up onto the bicycle track.",
    photoUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    resolutionEvidence: {
      verified: true,
      verifiedBy: "Senior Inspector Marcus Vance",
      date: "Nov 20, 2026",
      evidenceNotes:
        "High-pressure hydro-jetting cleared 1.2 metric tons of sediment. Structural culvert sleeve tested and cleared for 100% flow throughput. On-site photographic evidence verified by Municipal Quality Control.",
      evidencePhoto:
        "https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?w=600&auto=format&fit=crop&q=80",
    },
    officerNotes: [
      {
        date: "Nov 19, 2026 • 10:00 AM",
        officer: "Officer Elena Ramos",
        note: "Dispatched hydro-jetting vacuum Unit 03. Coordinated with Riverfront Parks for branch clearance.",
      },
    ],
    timeline: [
      {
        step: "Submitted",
        date: "Nov 18, 2026 • 02:10 PM",
        notes: "Report logged with geospatial coordinates.",
      },
      {
        step: "Under Review",
        date: "Nov 18, 2026 • 03:00 PM",
        notes: "Assigned to Public Works Drainage Rapid Response.",
      },
      {
        step: "In Progress",
        date: "Nov 19, 2026 • 09:30 AM",
        notes: "Vacuum extraction truck Unit 03 deployed to site.",
      },
      {
        step: "Resolved",
        date: "Nov 20, 2026 • 04:45 PM",
        notes: "Culvert obstruction cleared, hydro-tested, and verified on-site by Inspector M. Vance.",
      },
    ],
    aiRelatedComplaints: [
      {
        id: "CP-2026-4884",
        title: "Downstream drainage surcharge at Bridge Pier",
        sector: "Public Works",
        heuristicScore: 90,
        proximity: "250m downstream",
        timeDelta: "Simultaneous rainfall event",
        recurrence: "Seasonal siltation hotspot",
        categoryLink: "Culvert discharge flows directly to Bridge Pier 4 weir",
        widerImpact: "Resolved backpressure flooding across 300m of bike track",
        verificationStatus: "verified",
        verifiedBy: "Senior Inspector Marcus Vance",
        verificationNote: "Field inspection confirmed clear water drainage after culvert clearance (Demo record).",
      },
    ],
  },
  {
    id: "CP-CIT-2026-8210",
    title: "Overflowing public waste bin scattering litter across bus shelter",
    category: "Sanitation",
    status: "Resolved",
    ward: "Ward 3 • Greenwood East",
    locationAddress: "Bus Shelter 14B, Greenwood Avenue",
    submittedDate: "Nov 16, 2026",
    assignedDepartment: "Sanitation & Waste Management",
    priority: "Low",
    fieldInspectionRequired: false,
    description:
      "Solar compacting bin mechanism jammed due to oversized carton, leading to overflow around passenger waiting bench.",
    photoUrl: null,
    resolutionEvidence: {
      verified: true,
      verifiedBy: "Operations Supervisor Karen Diaz",
      date: "Nov 17, 2026",
      evidenceNotes:
        "Compactor mechanism cleared and area sanitized. Verification logged for demo record.",
      evidencePhoto: null,
    },
    officerNotes: [
      {
        date: "Nov 16, 2026 • 11:35 AM",
        officer: "Officer Elena Ramos",
        note: "Auto-forwarded to Waste Logistics Route 4 van.",
      },
    ],
    timeline: [
      {
        step: "Submitted",
        date: "Nov 16, 2026 • 11:05 AM",
        notes: "Report logged.",
      },
      {
        step: "Under Review",
        date: "Nov 16, 2026 • 11:30 AM",
        notes: "Simulated dispatch routing matched with Waste Management queue.",
      },
      {
        step: "In Progress",
        date: "Nov 16, 2026 • 01:15 PM",
        notes: "Sanitation maintenance van en route.",
      },
      {
        step: "Resolved",
        date: "Nov 17, 2026 • 09:30 AM",
        notes: "Bin mechanism repaired and area sanitized.",
      },
    ],
    aiRelatedComplaints: [],
  },
]

const STORAGE_KEY = "civicpulse_citizen_complaints_v1"
const AUDIT_LOG_KEY = "civicpulse_officer_audit_log_v1"
export const DATA_CHANGE_EVENT = "civicpulse:data-updated"

/**
 * Dispatches a custom notification event for in-app real-time synchronization.
 */
export function notifyDataChanged() {
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    try {
      window.dispatchEvent(new CustomEvent(DATA_CHANGE_EVENT))
    } catch (e) {
      console.warn("Event dispatch failed:", e)
    }
  }
}

/**
 * Subscribes a callback to data changes across both the same tab (CustomEvent)
 * and other browser tabs (storage event). Returns an unsubscribe function.
 */
export function subscribeToDataChanges(callback) {
  if (typeof window === "undefined" || !callback) return () => {}

  const handleCustom = () => callback()
  const handleStorage = (e) => {
    if (!e || e.key === STORAGE_KEY || e.key === AUDIT_LOG_KEY || !e.key) {
      callback()
    }
  }

  window.addEventListener(DATA_CHANGE_EVENT, handleCustom)
  window.addEventListener("storage", handleStorage)

  return () => {
    window.removeEventListener(DATA_CHANGE_EVENT, handleCustom)
    window.removeEventListener("storage", handleStorage)
  }
}

/**
 * Mapping table for legacy department labels to ensure backward-compatibility
 * with existing user records stored in browser localStorage.
 */
export const LEGACY_DEPARTMENT_MAP = {
  "Municipal Electrical Board": "Municipal Electrical Grid Authority",
  "Municipal Electrical Grid": "Municipal Electrical Grid Authority",
  "Public Works Drainage Crew": "Public Works & Flood Mitigation",
  "Public Works Drainage": "Public Works & Flood Mitigation",
  "Sanitation & Waste Rapid Ops": "Sanitation & Waste Management",
  "Roads & Structural Maintenance": "Department of Roads & Structural Maintenance",
  "Water Works & Hydrology": "Water Works & Hydrology Board",
}

/**
 * Normalizes any legacy or abbreviated department reference to its canonical name.
 */
export function normalizeDepartmentName(name, category) {
  if (!name || typeof name !== "string") {
    return category ? getEstimatedDepartment(category) : "General Municipal Services Desk"
  }
  const trimmed = name.trim()
  if (LEGACY_DEPARTMENT_MAP[trimmed]) {
    return LEGACY_DEPARTMENT_MAP[trimmed]
  }
  return trimmed
}

/**
 * Ensures legacy records in storage receive canonical department references and sanitizes
 * legacy fabricated telemetry claims in simulated AI relationships without altering genuine records.
 */
export function normalizeComplaintRecord(record) {
  if (!record || typeof record !== "object") return record
  const canonicalDept = normalizeDepartmentName(record.assignedDepartment, record.category)
  let updatedRecord = record
  if (record.assignedDepartment !== canonicalDept) {
    updatedRecord = {
      ...updatedRecord,
      assignedDepartment: canonicalDept,
    }
  }
  // Sanitize only known legacy fabricated sensor/telemetry claims in AI relationships
  if (Array.isArray(updatedRecord.aiRelatedComplaints)) {
    const sanitizedAiLinks = updatedRecord.aiRelatedComplaints.map((link) => {
      if (!link || typeof link !== "object") return link
      const note = typeof link.verificationNote === "string" ? link.verificationNote : ""
      const isLegacyFabricatedClaim =
        (note.includes("acoustic sensor") || note.includes("pressure drop telemetry")) &&
        !note.includes("Not attributed")

      if (isLegacyFabricatedClaim) {
        return {
          ...link,
          verifiedBy: "Simulated Model Scenario",
          verificationNote:
            "Hypothetical Scenario Narrative: Simulated correlation modeling potential water main sub-base wash-out. Not attributed to a real officer or live acoustic sensor.",
        }
      }
      return link
    })
    updatedRecord = {
      ...updatedRecord,
      aiRelatedComplaints: sanitizedAiLinks,
    }
  }
  return updatedRecord
}

/**
 * Generates a collision-resistant unique complaint tracking reference ID.
 * Guarantees uniqueness against all existing records in storage.
 */
export function generateComplaintId(existingComplaints = []) {
  const existingIds = new Set(
    (existingComplaints || []).map((c) => (c && c.id ? c.id.toUpperCase() : ""))
  )
  const year = new Date().getFullYear()

  // First try 4-digit convention, verifying non-existence
  for (let attempt = 0; attempt < 50; attempt++) {
    const candidateSuffix = Math.floor(1000 + Math.random() * 9000)
    const candidateId = `CP-CIT-${year}-${candidateSuffix}`
    if (!existingIds.has(candidateId)) {
      return candidateId
    }
  }

  // Expanded entropy for dense spaces: 5 digits + timestamp slice
  for (let attempt = 0; attempt < 50; attempt++) {
    const candidateSuffix = Math.floor(10000 + Math.random() * 90000)
    const candidateId = `CP-CIT-${year}-${candidateSuffix}`
    if (!existingIds.has(candidateId)) {
      return candidateId
    }
  }

  // Final guaranteed fallback
  return `CP-CIT-${year}-${Date.now().toString().slice(-4)}${Math.floor(100 + Math.random() * 900)}`
}

/**
 * Loads citizen & officer complaints from localStorage or initializes with default mock records.
 * Transparently normalizes legacy department references without data loss.
 */
export function getCitizenComplaints() {
  if (typeof window === "undefined") {
    return INITIAL_CITIZEN_COMPLAINTS
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CITIZEN_COMPLAINTS))
      return INITIAL_CITIZEN_COMPLAINTS
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return INITIAL_CITIZEN_COMPLAINTS
    }
    return parsed.map(normalizeComplaintRecord)
  } catch (err) {
    console.warn("CivicPulse local storage error:", err)
    return INITIAL_CITIZEN_COMPLAINTS
  }
}

/**
 * Adds a new citizen complaint to local storage with collision-resistant ID.
 */
export function addCitizenComplaint(data) {
  const complaints = getCitizenComplaints()
  const newId = generateComplaintId(complaints)

  const todayStr = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  const timeStr = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  })

  const newRecord = {
    id: newId,
    title: data.title.trim(),
    category: data.category,
    status: "Submitted",
    ward: data.ward,
    locationAddress: data.locationAddress.trim(),
    submittedDate: todayStr,
    assignedDepartment: getEstimatedDepartment(data.category),
    priority: data.priority || "Medium",
    fieldInspectionRequired: false,
    description: data.description.trim(),
    photoUrl: data.photoUrl || null,
    resolutionEvidence: null,
    officerNotes: [],
    timeline: [
      {
        step: "Submitted",
        date: `${todayStr} • ${timeStr}`,
        notes: `Grievance submitted via Citizen Web Portal. Assigned unique municipal reference ID ${newId}.`,
      },
    ],
    aiRelatedComplaints: generateMockAiSuggestions(data.category, data.ward),
  }

  const updated = [newRecord, ...complaints]
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    notifyDataChanged()
  } catch (e) {
    console.warn("Could not save to local storage:", e)
  }
  return newRecord
}

/**
 * Updates a complaint in localStorage with officer action audit trail.
 */
export function updateComplaint(id, updates, officerAction) {
  const complaints = getCitizenComplaints()
  const index = complaints.findIndex((c) => c.id === id)
  if (index === -1) return null

  const current = complaints[index]
  const todayStr = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  const timeStr = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  })

  // Append new officer note if present
  let officerNotes = current.officerNotes || []
  if (updates.newOfficerNote) {
    officerNotes = [
      ...officerNotes,
      {
        date: `${todayStr} • ${timeStr}`,
        officer: updates.officerName || "Officer Elena Ramos",
        note: updates.newOfficerNote.trim(),
      },
    ]
  }

  // Append new timeline step if status changed
  let timeline = current.timeline || []
  if (updates.status && updates.status !== current.status) {
    timeline = [
      ...timeline,
      {
        step: updates.status,
        date: `${todayStr} • ${timeStr}`,
        notes: updates.statusChangeNote || `Status updated to ${updates.status} by ${updates.officerName || "Officer Elena Ramos"}.`,
      },
    ]
  }

  if (updates.assignedDepartment) {
    updates.assignedDepartment = normalizeDepartmentName(updates.assignedDepartment, current.category)
  }

  const updatedRecord = {
    ...current,
    ...updates,
    officerNotes,
    timeline,
  }

  delete updatedRecord.newOfficerNote
  delete updatedRecord.statusChangeNote
  delete updatedRecord.officerName

  complaints[index] = updatedRecord

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
    notifyDataChanged()
  } catch (e) {
    console.warn("Error saving updated complaint:", e)
  }

  // Record audit log
  if (officerAction) {
    logOfficerAction({
      complaintId: id,
      action: officerAction.action,
      details: officerAction.details,
      officer: updates.officerName || "Officer Elena Ramos",
      timestamp: `${todayStr} • ${timeStr}`,
    })
  }

  return updatedRecord
}

/**
 * Reviews an AI-suggested related complaint linkage.
 */
export function updateAiRelationship(complaintId, relatedId, verificationStatus, notes = "") {
  const complaints = getCitizenComplaints()
  const index = complaints.findIndex((c) => c.id === complaintId)
  if (index === -1) return null

  const complaint = complaints[index]
  const aiLinks = (complaint.aiRelatedComplaints || []).map((link) => {
    if (link.id === relatedId) {
      return {
        ...link,
        verificationStatus, // "verified" | "rejected" | "further_investigation"
        verifiedBy: "Simulated Review",
        verificationNote: notes || null,
      }
    }
    return link
  })

  complaints[index] = {
    ...complaint,
    aiRelatedComplaints: aiLinks,
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
    notifyDataChanged()
  } catch (e) {
    console.warn("Error updating AI relationship:", e)
  }

  logOfficerAction({
    complaintId,
    action: `Relationship Review: ${verificationStatus.toUpperCase()}`,
    details: `Marked relation to ${relatedId} as ${verificationStatus}. ${notes ? `Notes: ${notes}` : ""}`,
    officer: "Officer Elena Ramos",
    timestamp: `${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} • ${new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`,
  })

  return complaints[index]
}

/**
 * Manages Officer Action Audit Logs
 */
export function getOfficerAuditLogs() {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(AUDIT_LOG_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function logOfficerAction(entry) {
  if (typeof window === "undefined") return
  const current = getOfficerAuditLogs()
  const updated = [
    {
      id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...entry,
    },
    ...current,
  ].slice(0, 50) // keep latest 50
  try {
    localStorage.setItem(AUDIT_LOG_KEY, JSON.stringify(updated))
    notifyDataChanged()
  } catch (e) {
    console.warn("Error logging officer action:", e)
  }
}

function getEstimatedDepartment(category) {
  switch (category) {
    case "Roads":
      return "Department of Roads & Structural Maintenance"
    case "Water":
      return "Water Works & Hydrology Board"
    case "Electricity":
      return "Municipal Electrical Grid Authority"
    case "Sanitation":
      return "Sanitation & Waste Management"
    case "Drainage":
      return "Public Works & Flood Mitigation"
    case "Public Safety":
      return "Municipal Public Safety & Traffic Bureau"
    default:
      return "General Municipal Services Desk"
  }
}

function generateMockAiSuggestions(category, ward) {
  return [
    {
      id: `CP-REF-${Math.floor(1000 + Math.random() * 9000)}`,
      title: `Related simulated incident pattern in ${ward.split("•")[0].trim()}`,
      sector: category,
      heuristicScore: 78,
      proximity: "Within 180m radius",
      timeDelta: "Within 4h window",
      recurrence: "Cluster threshold exceeded",
      categoryLink: `Adjacent ${category.toLowerCase()} infrastructure co-occurrence`,
      widerImpact: "Potential localized utility disruption",
      verificationStatus: "unreviewed",
      verifiedBy: null,
      verificationNote: null,
    },
  ]
}

export const MUNICIPAL_DEPARTMENTS = [
  {
    id: "roads",
    name: "Department of Roads & Structural Maintenance",
    category: "Roads",
    lead: "Maria Gonzalez",
    title: "Chief Civil Engineer",
    contact: "roads.ops@civicpulse.gov",
    activeCrews: 12,
    baseCapacity: 15,
  },
  {
    id: "water",
    name: "Water Works & Hydrology Board",
    category: "Water",
    lead: "Eng. Rajiv Sharma",
    title: "Senior Hydrologist",
    contact: "water.ops@civicpulse.gov",
    activeCrews: 8,
    baseCapacity: 10,
  },
  {
    id: "electricity",
    name: "Municipal Electrical Grid Authority",
    category: "Electricity",
    lead: "Carlos Mendoza",
    title: "Grid Operations Lead",
    contact: "grid.ops@civicpulse.gov",
    activeCrews: 5,
    baseCapacity: 8,
  },
  {
    id: "sanitation",
    name: "Sanitation & Waste Management",
    category: "Sanitation",
    lead: "Amina Yusuf",
    title: "Waste Operations Director",
    contact: "waste.ops@civicpulse.gov",
    activeCrews: 14,
    baseCapacity: 16,
  },
  {
    id: "drainage",
    name: "Public Works & Flood Mitigation",
    category: "Drainage",
    lead: "Senior Inspector Marcus Vance",
    title: "Drainage Infrastructure Head",
    contact: "flood.ops@civicpulse.gov",
    activeCrews: 8,
    baseCapacity: 10,
  },
  {
    id: "safety",
    name: "Municipal Public Safety & Traffic Bureau",
    category: "Public Safety",
    lead: "David Kim",
    title: "Transit & Traffic Director",
    contact: "safety.ops@civicpulse.gov",
    activeCrews: 6,
    baseCapacity: 8,
  },
]

export const MUNICIPAL_OFFICERS = [
  { id: "OP-4412", name: "Officer Elena Ramos", role: "Lead Triage & Dispatch Officer", department: "Central Dispatch" },
  { id: "QC-742", name: "Senior Inspector Marcus Vance", role: "Quality Control & Field Inspector", department: "Public Works & Flood Mitigation" },
  { id: "SO-319", name: "Inspector Karen Diaz", role: "Sanitation Rapid Operations Supervisor", department: "Sanitation & Waste Management" },
  { id: "ENG-08", name: "Maria Gonzalez", role: "Chief Civil Engineer", department: "Department of Roads & Structural Maintenance" },
  { id: "ENG-04", name: "Eng. Rajiv Sharma", role: "Senior Hydrologist", department: "Water Works & Hydrology Board" },
  { id: "ADM-01", name: "Dr. Maya Chen", role: "Chief Municipal Operations Administrator", department: "Municipal Administrative Command" },
]

/**
 * Reassigns a complaint to a new department and responsible officer with administrative justification.
 */
export function adminReassignComplaint(id, { newDepartment, newOfficer, reason, adminName = "Dr. Maya Chen" }) {
  const complaints = getCitizenComplaints()
  const index = complaints.findIndex((c) => c.id === id)
  if (index === -1) return null

  const current = complaints[index]
  const todayStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })

  const canonicalNewDepartment = normalizeDepartmentName(newDepartment, current.category)

  const assignmentHistory = [
    {
      timestamp: `${todayStr} • ${timeStr}`,
      fromDepartment: current.assignedDepartment || "Unassigned",
      toDepartment: canonicalNewDepartment,
      assignedOfficer: newOfficer || current.assignedOfficer || "Unassigned",
      reason: reason.trim(),
      adminName,
    },
    ...(current.assignmentHistory || []),
  ]

  const timeline = [
    ...current.timeline,
    {
      step: "Reassigned",
      date: `${todayStr} • ${timeStr}`,
      notes: `Administrative reassignment: ${current.assignedDepartment || "Unassigned"} → ${canonicalNewDepartment} by ${adminName}. Reason: ${reason.trim()}`,
    },
  ]

  const updatedRecord = {
    ...current,
    assignedDepartment: canonicalNewDepartment,
    assignedOfficer: newOfficer || current.assignedOfficer || null,
    assignmentHistory,
    timeline,
  }

  complaints[index] = updatedRecord

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
    notifyDataChanged()
  } catch (e) {
    console.warn("Error reassigning complaint:", e)
  }

  logOfficerAction({
    complaintId: id,
    action: "ADMINISTRATIVE REASSIGNMENT",
    details: `Reassigned from ${current.assignedDepartment} to ${canonicalNewDepartment} (${newOfficer || "Unassigned"}). Justification: ${reason.trim()}`,
    officer: adminName,
    timestamp: `${todayStr} • ${timeStr}`,
  })

  return updatedRecord
}

/**
 * Administrative certification or return of resolution evidence.
 */
export function adminCertifyResolution(id, { certified, adminNotes, adminName = "Dr. Maya Chen" }) {
  const complaints = getCitizenComplaints()
  const index = complaints.findIndex((c) => c.id === id)
  if (index === -1) return null

  const current = complaints[index]
  const todayStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })

  let updatedRecord = { ...current }

  if (certified) {
    // Guard: cannot certify without field-verified resolution evidence
    if (!current.resolutionEvidence) return null

    updatedRecord.resolutionEvidence = {
      ...current.resolutionEvidence,
      adminCertified: true,
      certifiedBy: adminName,
      certifiedDate: `${todayStr} • ${timeStr}`,
      adminNotes: adminNotes.trim(),
    }

    updatedRecord.timeline = [
      ...current.timeline,
      {
        step: "Admin Certified",
        date: `${todayStr} • ${timeStr}`,
        notes: `Physical resolution evidence formally certified by ${adminName}. Audit verification confirmed.`,
      },
    ]

    logOfficerAction({
      complaintId: id,
      action: "RESOLUTION CERTIFICATION",
      details: `Physical resolution formally certified by ${adminName}. Notes: ${adminNotes.trim()}`,
      officer: adminName,
      timestamp: `${todayStr} • ${timeStr}`,
    })
  } else {
    // Returned for re-inspection
    updatedRecord.status = "In Progress"
    updatedRecord.fieldInspectionRequired = true
    if (updatedRecord.resolutionEvidence) {
      updatedRecord.resolutionEvidence.adminCertified = false
      updatedRecord.resolutionEvidence.returnedReason = adminNotes.trim()
    }

    updatedRecord.timeline = [
      ...current.timeline,
      {
        step: "Returned for Re-inspection",
        date: `${todayStr} • ${timeStr}`,
        notes: `Resolution evidence rejected by ${adminName} for further inspection. Reason: ${adminNotes.trim()}`,
      },
    ]

    logOfficerAction({
      complaintId: id,
      action: "RESOLUTION REJECTED / RE-INSPECTION",
      details: `Resolution evidence rejected by ${adminName}. Ticket returned to In Progress for field re-inspection. Reason: ${adminNotes.trim()}`,
      officer: adminName,
      timestamp: `${todayStr} • ${timeStr}`,
    })
  }

  complaints[index] = updatedRecord

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
    notifyDataChanged()
  } catch (e) {
    console.warn("Error updating resolution certification:", e)
  }

  return updatedRecord
}

/**
 * Resets local storage back to default mock dataset.
 */
export function resetCitizenComplaints() {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CITIZEN_COMPLAINTS))
    localStorage.removeItem(AUDIT_LOG_KEY)
    notifyDataChanged()
  }
  return INITIAL_CITIZEN_COMPLAINTS
}

/**
 * Maps an authoritative complaint record to the unified dashboard representation
 * required by RecentComplaintsTable and ComplaintsPage without mutating the stored record.
 */
export function adaptComplaintForDisplay(record) {
  if (!record || typeof record !== "object") return null

  // Format relative/display time safely
  let displayTime = record.submittedDate || "Recently"
  if (record.timeline && record.timeline.length > 0) {
    const latest = record.timeline[record.timeline.length - 1]
    if (latest && latest.date) {
      displayTime = latest.date.split("•")[0]?.trim() || latest.date
    }
  }

  // Canonical ripple count based on correlated heuristic linkages
  const rippleCount = Array.isArray(record.aiRelatedComplaints)
    ? record.aiRelatedComplaints.length
    : 0

  return {
    id: record.id,
    title: record.title || "Untitled Grievance",
    category: record.category || "General",
    ward: record.ward || "Unassigned Ward",
    severity: record.priority || "Medium",
    status: record.status || "Submitted",
    rippleCount,
    reportedTime: displayTime,
    assignedTo: record.assignedDepartment || "General Municipal Services Desk",
    citizenReportsCount: 1,
    locationAddress: record.locationAddress || "",
    description: record.description || "",
    rawRecord: record,
  }
}

/**
 * Returns unified complaints adapted for dashboard and registry presentation.
 * Authoritative source: getCitizenComplaints().
 */
export function getUnifiedComplaints() {
  const records = getCitizenComplaints()
  return (records || []).map(adaptComplaintForDisplay).filter(Boolean)
}

/**
 * Computes authoritative KPI metrics directly from real complaint records.
 * NEVER adds static mock numbers to real records.
 */
export function getUnifiedKpiStats() {
  const records = getCitizenComplaints() || []
  const total = records.length

  // Pending triage encompasses both "Submitted" and "Under Review"
  const pending = records.filter(
    (c) => c.status === "Submitted" || c.status === "Under Review"
  ).length

  // In Progress
  const inProgress = records.filter((c) => c.status === "In Progress").length

  // Resolved & Closed
  const resolved = records.filter((c) => c.status === "Resolved").length

  const resolutionRate = total > 0 ? ((resolved / total) * 100).toFixed(1) : "0.0"

  return [
    {
      id: "total",
      title: "Total Complaints",
      value: total.toLocaleString(),
      subtext: "Aggregated municipal tickets",
      change: `${total} active`,
      changeType: "neutral",
      period: "local store",
      icon: "FileText",
      accentColor: "teal",
    },
    {
      id: "pending",
      title: "Pending Triage",
      value: pending.toLocaleString(),
      subtext: "Awaiting cross-department routing",
      change: pending === 0 ? "0 pending" : `${pending} active`,
      changeType: pending === 0 ? "positive" : "neutral",
      period: "local store",
      icon: "Clock",
      accentColor: "amber",
    },
    {
      id: "in_progress",
      title: "In Progress",
      value: inProgress.toLocaleString(),
      subtext: "Active field crews & investigations",
      change: `${inProgress} active`,
      changeType: "neutral",
      period: "dispatched",
      icon: "Activity",
      accentColor: "navy",
    },
    {
      id: "resolved",
      title: "Resolved & Closed",
      value: resolved.toLocaleString(),
      subtext: `${resolutionRate}% resolution rate`,
      change: `${resolved} resolved`,
      changeType: "positive",
      period: "local store",
      icon: "CheckCircle2",
      accentColor: "teal",
    },
  ]
}

/**
 * Returns the unified activity feed.
 * Real municipal audit logs are prioritized and clearly tagged as `isSimulation: false`.
 * If fewer real activities exist, baseline simulation events are included and explicitly marked `isSimulation: true`.
 */
export function getUnifiedActivityFeed(simulationBaseline = []) {
  const auditLogs = getOfficerAuditLogs() || []

  const realActivities = auditLogs.map((log) => {
    let type = "dispatch"
    const actUpper = (log.action || "").toUpperCase()
    if (actUpper.includes("CERTIF") || actUpper.includes("RESOL")) {
      type = "resolve"
    } else if (actUpper.includes("REASSIGN")) {
      type = "reroute"
    } else if (actUpper.includes("AI") || actUpper.includes("RELATION")) {
      type = "ai"
    }

    return {
      id: log.id,
      actor: log.officer || "Municipal Officer",
      action: log.details || log.action,
      time: log.timestamp || "Recently",
      department: log.action || "Audit Trail",
      type,
      isSimulation: false,
    }
  })

  const simulatedActivities = (simulationBaseline || []).map((sim) => ({
    ...sim,
    isSimulation: true,
  }))

  return {
    realActivities,
    simulatedActivities,
  }
}
