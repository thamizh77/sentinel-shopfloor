import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Volume2, VolumeX } from 'lucide-react';
import { useEffect } from 'react';

interface VoiceAlertToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  shouldPlayAlert?: boolean;
}

export function VoiceAlertToggle({ enabled, onToggle, shouldPlayAlert }: VoiceAlertToggleProps) {
  useEffect(() => {
    // Create a simple beep sound using Web Audio API
    if (shouldPlayAlert && enabled) {
      playAlertSound();
    }
  }, [shouldPlayAlert, enabled]);

  const playAlertSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  return (
    <Card className="p-6 bg-card/50 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {enabled ? (
            <Volume2 className="h-6 w-6 text-primary" />
          ) : (
            <VolumeX className="h-6 w-6 text-muted-foreground" />
          )}
          <div>
            <Label htmlFor="voice-alerts" className="text-lg font-semibold cursor-pointer">
              Voice Alerts
            </Label>
            <p className="text-sm text-muted-foreground">
              {enabled ? 'Audio notifications enabled' : 'Audio notifications disabled'}
            </p>
          </div>
        </div>
        <Switch
          id="voice-alerts"
          checked={enabled}
          onCheckedChange={onToggle}
        />
      </div>
    </Card>
  );
}
