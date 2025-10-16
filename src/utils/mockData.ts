import { Alert, ZoneStats, DashboardStats } from '@/types/safety';

const alertTypes = [
  'ppe_violation',
  'fire',
  'spill',
  'zone_breach',
  'fall',
  'temperature'
] as const;

const zones = [
  { id: 'zone-1', name: 'Assembly Line A' },
  { id: 'zone-2', name: 'Welding Station' },
  { id: 'zone-3', name: 'Storage Area' },
  { id: 'zone-4', name: 'Packaging Unit' },
];

const alertDescriptions: Record<string, string[]> = {
  ppe_violation: [
    'No helmet detected',
    'Missing safety gloves',
    'No safety jacket detected',
    'Incomplete PPE gear'
  ],
  fire: ['Fire detected', 'Smoke detected', 'High heat signature'],
  spill: ['Liquid spill detected', 'Hazardous material detected'],
  zone_breach: ['Unauthorized zone entry', 'Restricted area breach'],
  fall: ['Fall detected', 'Worker down'],
  temperature: ['Temperature threshold exceeded', 'Overheating detected']
};

let alertCounter = 1;
const alertHistory: Alert[] = [];

export function generateRandomAlert(): Alert {
  const zone = zones[Math.floor(Math.random() * zones.length)];
  const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
  const descriptions = alertDescriptions[alertType];
  
  const alert: Alert = {
    id: `alert-${alertCounter++}`,
    zoneId: zone.id,
    zoneName: zone.name,
    workerId: `W${Math.floor(Math.random() * 999) + 100}`,
    alertType,
    timestamp: new Date(),
    confidence: Math.floor(Math.random() * 30 + 70), // 70-99%
    snapshotUrl: `/api/snapshots/${zone.id}-${Date.now()}.jpg`,
    description: descriptions[Math.floor(Math.random() * descriptions.length)]
  };
  
  alertHistory.push(alert);
  return alert;
}

export function getAlertHistory(): Alert[] {
  return [...alertHistory].reverse();
}

export function clearAlertHistory(): void {
  alertHistory.length = 0;
  alertCounter = 1;
}

// localStorage persistence
const STORAGE_KEY = 'sentinel_alerts_history';

export function saveAlertsToStorage(alerts: Alert[]): void {
  try {
    const serialized = alerts.map(alert => ({
      ...alert,
      timestamp: alert.timestamp.toISOString()
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  } catch (error) {
    console.error('Failed to save alerts to localStorage', error);
  }
}

export function loadAlertsFromStorage(): Alert[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((alert: any) => ({
      ...alert,
      timestamp: new Date(alert.timestamp)
    }));
  } catch (error) {
    console.error('Failed to load alerts from localStorage', error);
    return [];
  }
}

export function generateZoneStats(): ZoneStats[] {
  return zones.map(zone => ({
    id: zone.id,
    name: zone.name,
    status: Math.random() > 0.8 ? 'alert' : 'active',
    detections: Math.floor(Math.random() * 50),
    violations: Math.floor(Math.random() * 10),
    temperature: Math.floor(Math.random() * 20 + 20) // 20-40°C
  }));
}

export function generateDashboardStats(alerts: Alert[]): DashboardStats {
  const recentAlerts = alerts.filter(
    alert => Date.now() - alert.timestamp.getTime() < 3600000 // last hour
  );
  
  return {
    complianceRate: Math.floor(Math.random() * 15 + 85), // 85-99%
    activeCameras: 4,
    unsafeEvents: recentAlerts.length,
    hazards: recentAlerts.filter(
      alert => ['fire', 'spill', 'fall'].includes(alert.alertType)
    ).length
  };
}
