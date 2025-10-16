import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Alert } from '@/types/safety';
import { History, Trash2, RefreshCw, Download, FileDown } from 'lucide-react';
import { HistoryModal } from './HistoryModal';

interface AlertsPanelProps {
  alerts: Alert[];
  onClear: () => void;
  onRefresh: () => void;
  allAlerts: Alert[];
}

export function AlertsPanel({ alerts, onClear, onRefresh, allAlerts }: AlertsPanelProps) {
  const [showHistory, setShowHistory] = useState(false);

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

  const downloadSnapshot = (url: string, alertId: string) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = url;
    link.download = `snapshot-${alertId}.jpg`;
    link.click();
  };

  const exportCSV = () => {
    const headers = ['Zone', 'Worker ID', 'Alert Type', 'Description', 'Time', 'Confidence'];
    const rows = alerts.map(alert => [
      alert.zoneName,
      alert.workerId,
      alert.alertType,
      alert.description,
      alert.timestamp.toLocaleString(),
      `${alert.confidence}%`
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `safety-alerts-${new Date().toISOString()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Active Alerts</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHistory(true)}
              className="flex items-center gap-2"
            >
              <History className="h-4 w-4" />
              View History
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onClear}
              className="flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Clear Alerts
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportCSV}
              className="flex items-center gap-2"
            >
              <FileDown className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Zone</TableHead>
                <TableHead>Worker ID</TableHead>
                <TableHead>Alert Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground">
                    No active alerts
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
                      {alert.timestamp.toLocaleTimeString()}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-semibold">{alert.confidence}%</span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => downloadSnapshot(alert.snapshotUrl, alert.id)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <HistoryModal
        open={showHistory}
        onClose={() => setShowHistory(false)}
        alerts={allAlerts}
      />
    </>
  );
}
