import { Activity, Camera, AlertTriangle, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { DashboardStats } from '@/types/safety';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { motion } from 'framer-motion';

interface DashboardHeaderProps {
  stats: DashboardStats;
}

export function DashboardHeader({ stats }: DashboardHeaderProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 border-success/20 bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Compliance Rate</p>
              <p className="text-3xl font-bold text-success">
                <AnimatedCounter value={stats.complianceRate} suffix="%" />
              </p>
            </div>
            <Activity className="h-10 w-10 text-success" />
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6 border-primary/20 bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Cameras</p>
              <p className="text-3xl font-bold text-primary">
                <AnimatedCounter value={stats.activeCameras} />
              </p>
            </div>
            <Camera className="h-10 w-10 text-primary" />
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 border-warning/20 bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Unsafe Events</p>
              <p className="text-3xl font-bold text-warning">
                <AnimatedCounter value={stats.unsafeEvents} />
              </p>
            </div>
            <AlertTriangle className="h-10 w-10 text-warning" />
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 border-destructive/20 bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Critical Hazards</p>
              <p className="text-3xl font-bold text-destructive">
                <AnimatedCounter value={stats.hazards} />
              </p>
            </div>
            <ShieldAlert className="h-10 w-10 text-destructive" />
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
