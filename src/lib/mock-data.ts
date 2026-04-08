import { 
  SecurityEvent, 
  Alert, 
  Person, 
  Zone, 
  Camera, 
  SecurityScore,
  Guest,
  Hardware,
  HardwareStatus
} from "@/types"

export const MOCK_SECURITY_SCORE: SecurityScore = {
  score: 98,
  trend: '+2.1%',
  status: 'optimal',
  breakdown: {
    unresolvedAlerts: 2,
    offlineCameras: 1,
    recentBreaches: 0,
    unknownFaces: 0,
    configScore: 100
  }
};

export const MOCK_EVENTS: SecurityEvent[] = [
  { id: '1', timestamp: '2026-04-07T14:30:00Z', eventType: 'entry', zoneId: 'z1', zoneName: 'Substation Alpha', cameraId: 'c1', personId: 'p1', personName: 'Dr. Alan Grant', confidence: 0.99 },
  { id: '2', timestamp: '2026-04-07T13:15:00Z', eventType: 'unknown', zoneId: 'z2', zoneName: 'Grid Control Room (HQ)', cameraId: 'c2', confidence: 0.82 },
  { id: '3', timestamp: '2026-04-07T11:42:00Z', eventType: 'motion', zoneId: 'z3', zoneName: 'Transformer Deck B', personName: 'Tech Team Delta', cameraId: 'c3', confidence: 1.0 },
  { id: '4', timestamp: '2026-04-07T09:05:00Z', eventType: 'breach', zoneId: 'z4', zoneName: 'Perimeter Fence Sector 4', cameraId: 'c3', confidence: 0.95 },
  { id: '5', timestamp: '2026-04-07T08:30:00Z', eventType: 'entry', zoneId: 'z1', zoneName: 'Substation Bravo', cameraId: 'c1', personName: 'Sarah Connor', confidence: 0.98 },
];

export const MOCK_ALERTS: Alert[] = [
  { id: 'a1', eventId: '1', createdAt: '2026-04-07T14:35:00Z', alertType: 'Unauthorized Access Attempt', zoneName: 'Grid Node 14', severity: 'critical', resolved: false, personName: undefined },
  { id: 'a2', eventId: '2', createdAt: '2026-04-07T13:20:00Z', alertType: 'SCADA Network Anomaly', zoneName: 'Main Control Network', severity: 'warning', resolved: false, personName: undefined },
  { id: 'a3', eventId: '3', createdAt: '2026-04-07T10:00:00Z', alertType: 'Routine Maintenance Overdue', zoneName: 'Transformer Deck B', severity: 'info', resolved: true, personName: undefined },
];

export const MOCK_ZONES: Zone[] = [
  { id: 'z1', name: 'Substation Alpha', accessLevel: 'restricted', allowedPeople: ['p1', 'p2'], cameraCount: 12, lastActivity: '10 mins ago' },
  { id: 'z2', name: 'Grid Control HQ', accessLevel: 'monitored', allowedPeople: ['all'], cameraCount: 34, lastActivity: 'Just now' },
  { id: 'z3', name: 'High-Voltage Switchyard', accessLevel: 'restricted', allowedPeople: ['p1'], cameraCount: 8, lastActivity: '2 hours ago' },
  { id: 'z4', name: 'Perimeter Fence (North)', accessLevel: 'monitored', allowedPeople: ['all'], cameraCount: 22, lastActivity: '5 hours ago' },
];

export const MOCK_PEOPLE: Person[] = [
  { id: 'p1', name: 'Atharva', role: 'admin', allowedZones: ['all'], lastSeen: '10 mins ago', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'p2', name: 'Marcus Cho', role: 'operator', allowedZones: ['Substation Alpha', 'Grid Control HQ'], lastSeen: '2 hours ago', accessStart: '08:00', accessEnd: '18:00', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'p3', name: 'Sarah Connor', role: 'technician', allowedZones: ['Substation Bravo'], lastSeen: 'Today 08:30', accessStart: '06:00', accessEnd: '20:00', createdAt: '2026-01-01T00:00:00Z' },
];

export const MOCK_CONTRACTORS: Guest[] = [
  { id: 'g1', name: 'Sigma Engineering Corp', role: 'worker', allowedZones: ['Substation Alpha'], checkIn: '2026-04-07', checkOut: '2026-04-14', declaredCount: 3, detectedCount: 3, createdAt: '2026-04-07T00:00:00Z' },
  { id: 'g2', name: 'Apex Grid Service Team', role: 'worker', allowedZones: ['Transformer Deck B'], checkIn: '2026-04-06', checkOut: '2026-04-08', declaredCount: 2, detectedCount: 4, createdAt: '2026-04-06T00:00:00Z' },
];

export const MOCK_CAMERAS: Camera[] = [
  { id: 'c1', name: 'Cam-Alpha-01', zoneId: 'z1', zoneName: 'Substation Alpha', status: 'online' },
  { id: 'c2', name: 'Cam-HQ-Main', zoneId: 'z2', zoneName: 'Grid Control HQ', status: 'online' },
  { id: 'c3', name: 'Cam-Fence-N4', zoneId: 'z4', zoneName: 'Perimeter Fence (North)', status: 'offline' },
];

export const MOCK_HARDWARE: Hardware[] = [
  { id: 'h1', name: 'Main Power Gateway', type: 'Gateway', status: 'safe', lastChecked: '2 mins ago', location: 'Control Room', ipAddress: '192.168.1.10', macAddress: '00:1A:2B:3C:4D:5E' },
  { id: 'h2', name: 'Substation-A Controller', type: 'PLC', status: 'warning', lastChecked: '5 mins ago', location: 'Substation Alpha', ipAddress: '192.168.2.1', macAddress: '00:1B:44:11:3A:B7' },
  { id: 'h3', name: 'South Perimeter Sensor', type: 'Sensor', status: 'breach', lastChecked: 'Just now', location: 'Fence Sector 4', ipAddress: '192.168.4.15', macAddress: '00:0A:95:9D:68:16' },
  { id: 'h4', name: 'Network Core Switch', type: 'Switch', status: 'safe', lastChecked: '12 mins ago', location: 'Data Center', ipAddress: '10.0.0.1', macAddress: '00:C0:CA:11:22:33' },
  { id: 'h5', name: 'Transformer-B Monitor', type: 'Sensor', status: 'safe', lastChecked: '1 min ago', location: 'Transformer Deck B', ipAddress: '192.168.3.11', macAddress: '08:00:27:AE:C2:14' },
  { id: 'h6', name: 'Backup Generator Sync', type: 'PLC', status: 'offline', lastChecked: '1 hour ago', location: 'Generator Room', ipAddress: '192.168.1.50', macAddress: '00:14:22:01:23:45' },
  { id: 'h7', name: 'Fire Suppression Hub', type: 'Controller', status: 'safe', lastChecked: '10 mins ago', location: 'All Zones', ipAddress: '192.168.1.100', macAddress: 'E0:CB:4E:99:88:77' },
  { id: 'h8', name: 'Grid Node 14 (SCADA)', type: 'Gateway', status: 'breach', lastChecked: '3 mins ago', location: 'Main Control Network', ipAddress: '172.16.0.44', macAddress: 'FC:FB:FB:01:02:03' },
];
