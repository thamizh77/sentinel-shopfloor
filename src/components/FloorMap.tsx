import { Card } from '@/components/ui/card';
import { ZoneStats } from '@/types/safety';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloorMapProps {
  zones: ZoneStats[];
}

export function FloorMap({ zones }: FloorMapProps) {
  const [hoveredZone, setHoveredZone] = useState<number | null>(null);

  const getZoneColor = (zone: ZoneStats) => {
    if (zone.status === 'alert' || zone.violations > 5 || (zone.temperature && zone.temperature > 35)) {
      return '#ef4444'; // red
    }
    if (zone.violations > 0 || (zone.temperature && zone.temperature > 30)) {
      return '#f59e0b'; // amber
    }
    return '#10b981'; // green
  };

  const zonePositions = [
    { x: 200, y: 140 },
    { x: 600, y: 140 },
    { x: 200, y: 440 },
    { x: 600, y: 440 }
  ];

  return (
    <Card className="p-6 bg-card/50 backdrop-blur relative">
      <h2 className="text-2xl font-bold mb-4">Floor Map</h2>
      <div className="relative">
        <svg viewBox="0 0 800 600" className="w-full h-auto">
        {/* Background */}
        <rect width="800" height="600" fill="hsl(var(--secondary))" />
        
        {/* Grid lines */}
        {[...Array(9)].map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 100}
            y1="0"
            x2={i * 100}
            y2="600"
            stroke="hsl(var(--border))"
            strokeWidth="1"
            opacity="0.3"
          />
        ))}
        {[...Array(7)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 100}
            x2="800"
            y2={i * 100}
            stroke="hsl(var(--border))"
            strokeWidth="1"
            opacity="0.3"
          />
        ))}

          {/* Zone 1 - Assembly Line A (Top Left) */}
          <rect
            x="50"
            y="50"
            width="300"
            height="200"
            fill={getZoneColor(zones[0])}
            fillOpacity="0.3"
            stroke={getZoneColor(zones[0])}
            strokeWidth="3"
            rx="8"
            onMouseEnter={() => setHoveredZone(0)}
            onMouseLeave={() => setHoveredZone(null)}
            style={{ cursor: 'pointer', transition: 'all 0.3s' }}
          />
          <text x="200" y="140" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="bold">
            Zone 1
          </text>
          <text x="200" y="165" textAnchor="middle" fill="currentColor" fontSize="14">
            Assembly Line A
          </text>

          {/* Zone 2 - Welding Station (Top Right) */}
          <rect
            x="450"
            y="50"
            width="300"
            height="200"
            fill={getZoneColor(zones[1])}
            fillOpacity="0.3"
            stroke={getZoneColor(zones[1])}
            strokeWidth="3"
            rx="8"
            onMouseEnter={() => setHoveredZone(1)}
            onMouseLeave={() => setHoveredZone(null)}
            style={{ cursor: 'pointer', transition: 'all 0.3s' }}
          />
          <text x="600" y="140" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="bold">
            Zone 2
          </text>
          <text x="600" y="165" textAnchor="middle" fill="currentColor" fontSize="14">
            Welding Station
          </text>

          {/* Zone 3 - Storage Area (Bottom Left) */}
          <rect
            x="50"
            y="350"
            width="300"
            height="200"
            fill={getZoneColor(zones[2])}
            fillOpacity="0.3"
            stroke={getZoneColor(zones[2])}
            strokeWidth="3"
            rx="8"
            onMouseEnter={() => setHoveredZone(2)}
            onMouseLeave={() => setHoveredZone(null)}
            style={{ cursor: 'pointer', transition: 'all 0.3s' }}
          />
          <text x="200" y="440" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="bold">
            Zone 3
          </text>
          <text x="200" y="465" textAnchor="middle" fill="currentColor" fontSize="14">
            Storage Area
          </text>

          {/* Zone 4 - Packaging Unit (Bottom Right) */}
          <rect
            x="450"
            y="350"
            width="300"
            height="200"
            fill={getZoneColor(zones[3])}
            fillOpacity="0.3"
            stroke={getZoneColor(zones[3])}
            strokeWidth="3"
            rx="8"
            onMouseEnter={() => setHoveredZone(3)}
            onMouseLeave={() => setHoveredZone(null)}
            style={{ cursor: 'pointer', transition: 'all 0.3s' }}
          />
          <text x="600" y="440" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="bold">
            Zone 4
          </text>
          <text x="600" y="465" textAnchor="middle" fill="currentColor" fontSize="14">
            Packaging Unit
          </text>
        </svg>

        {/* Hover Tooltip */}
        <AnimatePresence>
          {hoveredZone !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bg-popover text-popover-foreground border rounded-lg shadow-lg p-4 pointer-events-none z-10"
              style={{
                left: `${(zonePositions[hoveredZone].x / 800) * 100}%`,
                top: `${(zonePositions[hoveredZone].y / 600) * 100}%`,
                transform: 'translate(-50%, -120%)'
              }}
            >
              <div className="space-y-1 text-sm">
                <p className="font-semibold">{zones[hoveredZone].name}</p>
                <p className="text-xs">Status: <span className={zones[hoveredZone].status === 'alert' ? 'text-destructive' : 'text-success'}>{zones[hoveredZone].status}</span></p>
                <p className="text-xs">Violations: {zones[hoveredZone].violations}</p>
                {zones[hoveredZone].temperature && (
                  <p className="text-xs">Temperature: {zones[hoveredZone].temperature}°C</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}
