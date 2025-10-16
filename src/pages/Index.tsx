import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/DashboardHeader';
import { CameraZone } from '@/components/CameraZone';
import { AlertsPanel } from '@/components/AlertsPanel';
import { FloorMap } from '@/components/FloorMap';
import { VoiceAlertToggle } from '@/components/VoiceAlertToggle';
import { Navbar } from '@/components/Navbar';
import { SystemInitializing } from '@/components/SystemInitializing';
import { WorkerProfile } from '@/components/WorkerProfile';
import { Alert, ZoneStats } from '@/types/safety';
import {
  generateRandomAlert,
  generateZoneStats,
  generateDashboardStats,
  getAlertHistory,
  clearAlertHistory,
  saveAlertsToStorage,
  loadAlertsFromStorage
} from '@/utils/mockData';
import { useToast } from '@/hooks/use-toast';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Index = () => {
  const [activeAlerts, setActiveAlerts] = useState<Alert[]>([]);
  const [zones, setZones] = useState<ZoneStats[]>(generateZoneStats());
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [shouldPlayAlert, setShouldPlayAlert] = useState(false);
  const { toast } = useToast();

  // Load alerts from localStorage on mount
  useEffect(() => {
    const saved = loadAlertsFromStorage();
    if (saved.length > 0) {
      setActiveAlerts(saved.slice(0, 10));
    }
  }, []);

  // Auto-generate alerts every 10-20 seconds (demo mode)
  useEffect(() => {
    const interval = setInterval(() => {
      const newAlert = generateRandomAlert();
      const updatedAlerts = [newAlert, ...activeAlerts].slice(0, 10);
      setActiveAlerts(updatedAlerts);
      saveAlertsToStorage(updatedAlerts); // Persist to localStorage
      setZones(generateZoneStats());
      setLastUpdated(new Date());

      // Trigger audio alert
      if (voiceEnabled && ['fire', 'fall', 'temperature'].includes(newAlert.alertType)) {
        setShouldPlayAlert(prev => !prev);
      }

      // Show toast notification
      toast({
        title: `${newAlert.alertType.replace('_', ' ').toUpperCase()}`,
        description: `${newAlert.zoneName} - ${newAlert.description}`,
        variant: ['fire', 'fall'].includes(newAlert.alertType) ? 'destructive' : 'default',
      });
    }, Math.random() * 10000 + 10000); // 10-20 seconds

    return () => clearInterval(interval);
  }, [voiceEnabled, toast, activeAlerts]);

  // Auto-refresh stats every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(generateZoneStats());
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleClearAlerts = () => {
    setActiveAlerts([]);
    saveAlertsToStorage([]);
    toast({
      title: 'Alerts Cleared',
      description: 'All active alerts have been cleared',
    });
  };

  const handleRefresh = () => {
    setZones(generateZoneStats());
    setLastUpdated(new Date());
    toast({
      title: 'Refreshed',
      description: 'Camera feeds and data refreshed',
    });
  };

  const stats = generateDashboardStats(activeAlerts);

  const mockWorkers = [
    { workerId: 'W101', name: 'Rajesh Kumar', role: 'Assembly Operator', lastAlert: 'No helmet detected', alertCount: 2 },
    { workerId: 'W205', name: 'Priya Sharma', role: 'Welding Technician', lastAlert: undefined, alertCount: 0 },
    { workerId: 'W312', name: 'Amit Patel', role: 'Safety Inspector', lastAlert: undefined, alertCount: 0 },
  ];

  return (
    <>
      <SystemInitializing />
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <div className="container mx-auto p-6 space-y-6">
          {/* Last Updated Timestamp */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Clock className="h-4 w-4" />
            <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
          </motion.div>

          {/* Stats Overview */}
          <DashboardHeader stats={stats} />

          {/* Worker Profiles */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold">Active Workers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockWorkers.map(worker => (
                <WorkerProfile key={worker.workerId} {...worker} />
              ))}
            </div>
          </div>

          {/* Camera Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {zones.map((zone, index) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CameraZone zone={zone} />
              </motion.div>
            ))}
          </div>

          {/* Alerts Panel */}
          <AlertsPanel
            alerts={activeAlerts}
            allAlerts={getAlertHistory()}
            onClear={handleClearAlerts}
            onRefresh={handleRefresh}
          />

          {/* Floor Map & Voice Toggle */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <FloorMap zones={zones} />
            </div>
            <div>
              <VoiceAlertToggle 
                enabled={voiceEnabled} 
                onToggle={setVoiceEnabled}
                shouldPlayAlert={shouldPlayAlert}
              />
            </div>
          </div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center py-6 text-sm text-muted-foreground border-t mt-12"
          >
            Built by <span className="font-semibold text-primary">SRM Techno Team</span> — Hackathon 2025
          </motion.footer>
        </div>
      </div>
    </>
  );
};

export default Index;
