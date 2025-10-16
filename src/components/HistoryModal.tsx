import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/types/safety';
import { ScrollArea } from '@/components/ui/scroll-area';

interface HistoryModalProps {
  open: boolean;
  onClose: () => void;
  alerts: Alert[];
}

export function HistoryModal({ open, onClose, alerts }: HistoryModalProps) {
  const getAlertColor = (type: string) => {
    switch (type) {
      case 'fire':
      case 'fall':
        return 'destructive';
      case 'ppe_violation':
      case 'zone_breach':
        return 'default';
      case 'temperature':
      case 'spill':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Alert History</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Zone</TableHead>
                <TableHead>Worker ID</TableHead>
                <TableHead>Alert Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Confidence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No alert history
                  </TableCell>
                </TableRow>
              ) : (
                alerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell className="font-medium">{alert.zoneName}</TableCell>
                    <TableCell>{alert.workerId}</TableCell>
                    <TableCell>
                      <Badge variant={getAlertColor(alert.alertType)}>
                        {alert.alertType.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>{alert.description}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {alert.timestamp.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-semibold">{alert.confidence}%</span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
