export interface Alert {
  id: string;
  zoneId: string;
  zoneName: string;
  workerId: string;
  alertType: 'ppe_violation' | 'fire' | 'spill' | 'zone_breach' | 'fall' | 'temperature';
  timestamp: Date;
  confidence: number;
  snapshotUrl: string;
  description: string;
}

export interface ZoneStats {
  id: string;
  name: string;
  status: 'active' | 'alert' | 'offline';
  detections: number;
  violations: number;
  temperature?: number;
}

export interface DashboardStats {
  complianceRate: number;
  activeCameras: number;
  unsafeEvents: number;
  hazards: number;
}
