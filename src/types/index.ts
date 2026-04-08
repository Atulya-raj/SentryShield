export type Mode = 'home' | 'airbnb'
export type GridMode = 'standard' | 'maintenance' | 'lockdown'
export type AccessLevel = 'open' | 'monitored' | 'restricted'
export type PersonRole = 'admin' | 'operator' | 'technician' | 'contractor' | 'owner' | 'family' | 'guest' | 'maid' | 'worker'
export type EventType = 'entry' | 'exit' | 'breach' | 'unknown' | 'motion' | 'tamper'
export type AlertSeverity = 'critical' | 'warning' | 'info'
export type CameraStatus = 'online' | 'offline'
export type OwnerPresence = 'home' | 'away'

export interface Person {
  id: string
  name: string
  role: PersonRole
  avatarUrl?: string
  allowedZones: string[]
  accessStart?: string
  accessEnd?: string
  validFrom?: string
  validUntil?: string
  lastSeen?: string
  createdAt: string
}

export interface Zone {
  id: string
  name: string
  accessLevel: AccessLevel
  allowedPeople: string[]
  cameraCount: number
  lastActivity?: string
}

export interface Camera {
  id: string
  name: string
  zoneId: string
  zoneName: string
  status: CameraStatus
  rtspUrl?: string
  thumbnailUrl?: string
}

export interface SecurityEvent {
  id: string
  personId?: string
  personName?: string
  personRole?: PersonRole
  zoneId: string
  zoneName: string
  cameraId: string
  eventType: EventType
  confidence?: number
  photoUrl?: string
  timestamp: string
}

export interface Alert {
  id: string
  eventId: string
  alertType: string
  severity: AlertSeverity
  personName?: string
  zoneName?: string
  photoUrl?: string
  resolved: boolean
  createdAt: string
}

export interface SecurityScore {
  score: number
  trend?: string
  status?: string
  breakdown: {
    unresolvedAlerts: number
    offlineCameras: number
    recentBreaches: number
    unknownFaces: number
    configScore: number
  }
}

export interface Guest extends Person {
  checkIn: string
  checkOut: string
  bookingRef?: string
  declaredCount: number
  detectedCount: number
}

export interface Property {
  id: string
  name: string
  mode: Mode
  address?: string
  ownerPresence: OwnerPresence
}

export type HardwareStatus = 'safe' | 'breach' | 'warning' | 'offline'

export interface Hardware {
  id: string
  name: string
  type: string
  status: HardwareStatus
  lastChecked: string
  location: string
  ipAddress?: string
  macAddress: string
}
