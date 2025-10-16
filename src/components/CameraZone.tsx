import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ZoneStats } from '@/types/safety';
import { Eye, AlertCircle } from 'lucide-react';
import { StatusPulse } from '@/components/StatusPulse';
import { motion } from 'framer-motion';

interface CameraZoneProps {
  zone: ZoneStats;
}

export function CameraZone({ zone }: CameraZoneProps) {
  const statusConfig = {
    active: { color: 'bg-success', icon: '🟢', label: 'Active' },
    alert: { color: 'bg-destructive', icon: '🔴', label: 'Alert' },
    offline: { color: 'bg-muted', icon: '⚫', label: 'Offline' }
  };

  const config = statusConfig[zone.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`overflow-hidden border-2 transition-all bg-card/50 backdrop-blur ${
        zone.status === 'alert' ? 'border-destructive shadow-lg shadow-destructive/20' : 'border-border hover:border-primary/50'
      }`}>
        <div className="relative aspect-video bg-secondary/50 flex items-center justify-center">
          {/* Placeholder for video/image */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-background/30" />
          <Eye className="h-16 w-16 text-muted-foreground/30 relative z-10" />
          
          {/* Animated glow for alerts */}
          {zone.status === 'alert' && (
            <motion.div
              className="absolute inset-0 bg-destructive/10"
              animate={{
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          )}
          
          {/* Status Badge with Pulse */}
          <div className="absolute top-3 left-3 flex gap-2 items-center">
            <StatusPulse status={zone.status} />
            <Badge className={`${config.color} text-white`}>
              <span className="mr-1">{config.icon}</span>
              {config.label}
            </Badge>
          </div>

          {/* Detection Count */}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur">
              {zone.detections} detections
            </Badge>
          </div>

          {/* Violations Badge */}
          {zone.violations > 0 && (
            <motion.div
              className="absolute bottom-3 right-3"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {zone.violations} violations
              </Badge>
            </motion.div>
          )}
        </div>

        <div className="p-4 bg-card">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg">{zone.name}</h3>
            <StatusPulse status={zone.status} />
          </div>
          <p className="text-sm text-muted-foreground">Zone ID: {zone.id}</p>
          {zone.temperature && (
            <p className="text-sm mt-1">
              <span className="text-muted-foreground">Temp: </span>
              <span className={zone.temperature > 35 ? 'text-destructive font-semibold' : 'text-foreground'}>
                {zone.temperature}°C
              </span>
            </p>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
