import { motion } from 'framer-motion';

interface StatusPulseProps {
  status: 'active' | 'alert' | 'offline';
}

export function StatusPulse({ status }: StatusPulseProps) {
  const colors = {
    active: 'bg-success',
    alert: 'bg-destructive',
    offline: 'bg-muted'
  };

  return (
    <div className="relative inline-flex">
      <motion.div
        className={`h-2 w-2 rounded-full ${colors[status]}`}
        animate={{
          scale: status === 'alert' ? [1, 1.2, 1] : 1,
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      {status === 'alert' && (
        <motion.div
          className="absolute inset-0 h-2 w-2 rounded-full bg-destructive"
          animate={{
            scale: [1, 2, 2],
            opacity: [0.7, 0, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      )}
    </div>
  );
}
