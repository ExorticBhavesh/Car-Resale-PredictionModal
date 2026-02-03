import React from 'react';
import AnimatedCar from './AnimatedCar';

const CarBackground: React.FC = () => {
  const cars = [
    { color: '#3b82f6', direction: 'right' as const, speed: 'normal' as const, top: '15%', delay: '0s', size: 0.6 },
    { color: '#ef4444', direction: 'left' as const, speed: 'fast' as const, top: '30%', delay: '2s', size: 0.8 },
    { color: '#10b981', direction: 'right' as const, speed: 'slow' as const, top: '45%', delay: '4s', size: 0.5 },
    { color: '#f59e0b', direction: 'left' as const, speed: 'normal' as const, top: '60%', delay: '1s', size: 0.7 },
    { color: '#8b5cf6', direction: 'right' as const, speed: 'fast' as const, top: '75%', delay: '3s', size: 0.55 },
    { color: '#06b6d4', direction: 'left' as const, speed: 'slow' as const, top: '85%', delay: '5s', size: 0.45 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Road lanes */}
      <div className="absolute inset-0">
        {[15, 30, 45, 60, 75, 85].map((top, index) => (
          <div
            key={index}
            className="absolute left-0 right-0 h-px bg-border/20"
            style={{ top: `${top}%` }}
          >
            {/* Dashed road markings */}
            <div className="absolute inset-0 flex items-center overflow-hidden">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-px bg-muted-foreground/20 mr-8 animate-road-line"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Animated cars */}
      {cars.map((car, index) => (
        <AnimatedCar key={index} {...car} />
      ))}
      
      {/* Ambient glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    </div>
  );
};

export default CarBackground;
