import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface WorkerProfileProps {
  workerId: string;
  name: string;
  role: string;
  lastAlert?: string;
  alertCount: number;
}

export function WorkerProfile({ workerId, name, role, lastAlert, alertCount }: WorkerProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="p-4 bg-card/50 backdrop-blur">
        <div className="flex items-start gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-semibold truncate">{name}</p>
              <Badge variant="outline" className="text-xs">{workerId}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{role}</p>
            {lastAlert && (
              <div className="flex items-center gap-1 text-xs text-warning">
                <AlertCircle className="h-3 w-3" />
                <span className="truncate">{lastAlert}</span>
              </div>
            )}
          </div>
          {alertCount > 0 && (
            <Badge variant="destructive" className="shrink-0">
              {alertCount}
            </Badge>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
