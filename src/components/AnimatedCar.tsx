import React from 'react';

interface AnimatedCarProps {
  color?: string;
  direction?: 'left' | 'right';
  speed?: 'slow' | 'normal' | 'fast';
  top?: string;
  delay?: string;
  size?: number;
}

const AnimatedCar: React.FC<AnimatedCarProps> = ({
  color = '#3b82f6',
  direction = 'right',
  speed = 'normal',
  top = '50%',
  delay = '0s',
  size = 1,
}) => {
  const getAnimationClass = () => {
    if (direction === 'left') {
      return speed === 'fast' ? 'animate-car-left-fast' : 'animate-car-left';
    }
    return speed === 'slow' ? 'animate-car-right-slow' : 'animate-car-right';
  };

  return (
    <div
      className={`absolute ${getAnimationClass()}`}
      style={{
        top,
        animationDelay: delay,
        transform: `scale(${size})`,
        zIndex: Math.floor(size * 10),
        filter: `drop-shadow(0 10px 30px ${color}40)`,
      }}
    >
      <svg
        width="220"
        height="80"
        viewBox="0 0 220 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Car shadow */}
        <ellipse cx="110" cy="72" rx="80" ry="6" fill="rgba(0,0,0,0.3)" />
        
        {/* Car body - main shape */}
        <path
          d="M25 52 L30 52 L35 38 L55 28 L75 24 L145 24 L165 28 L185 38 L190 52 L195 52 L195 58 L25 58 Z"
          fill={color}
        />
        
        {/* Car hood */}
        <path
          d="M165 28 L185 38 L190 52 L195 52 L195 48 L188 36 L168 26 Z"
          fill={`${color}dd`}
        />
        
        {/* Car roof */}
        <path
          d="M55 28 L75 24 L145 24 L165 28 L155 20 L85 18 L65 20 Z"
          fill={`${color}cc`}
        />
        
        {/* Windshield */}
        <path
          d="M58 27 L74 23 L74 42 L52 42 L58 27 Z"
          fill="rgba(135, 206, 235, 0.6)"
          stroke="rgba(200, 230, 255, 0.4)"
          strokeWidth="1"
        />
        
        {/* Rear window */}
        <path
          d="M162 27 L146 23 L146 42 L168 42 L162 27 Z"
          fill="rgba(135, 206, 235, 0.6)"
          stroke="rgba(200, 230, 255, 0.4)"
          strokeWidth="1"
        />
        
        {/* Side windows */}
        <path
          d="M78 23 L78 42 L108 42 L108 22 Z"
          fill="rgba(135, 206, 235, 0.5)"
          stroke="rgba(200, 230, 255, 0.3)"
          strokeWidth="1"
        />
        <path
          d="M112 22 L112 42 L142 42 L142 23 Z"
          fill="rgba(135, 206, 235, 0.5)"
          stroke="rgba(200, 230, 255, 0.3)"
          strokeWidth="1"
        />
        
        {/* Window divider (B-pillar) */}
        <rect x="108" y="22" width="4" height="21" fill={`${color}ee`} />
        
        {/* Door lines */}
        <line x1="75" y1="42" x2="75" y2="55" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        <line x1="145" y1="42" x2="145" y2="55" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        
        {/* Door handles */}
        <rect x="92" y="44" width="12" height="3" rx="1.5" fill="rgba(200,200,200,0.8)" />
        <rect x="118" y="44" width="12" height="3" rx="1.5" fill="rgba(200,200,200,0.8)" />
        
        {/* Side mirror */}
        <ellipse cx="52" cy="35" rx="5" ry="4" fill={`${color}ee`} />
        <ellipse cx="52" cy="35" rx="3" ry="2.5" fill="rgba(50,50,50,0.8)" />
        
        {/* Headlights */}
        <path d="M188 42 L195 44 L195 50 L188 52 Z" fill="rgba(255,255,255,0.95)" />
        <path d="M189 43 L193 44 L193 50 L189 51 Z" fill="#fff9c4" className="pulse-glow" />
        
        {/* Taillights */}
        <rect x="26" y="44" width="6" height="10" rx="1" fill="#dc2626" />
        <rect x="27" y="45" width="4" height="8" rx="1" fill="#ef4444" className="pulse-glow" />
        
        {/* Front grille */}
        <rect x="186" y="50" width="8" height="6" rx="1" fill="rgba(30,30,30,0.9)" />
        <line x1="188" y1="51" x2="188" y2="55" stroke="rgba(150,150,150,0.5)" strokeWidth="0.5" />
        <line x1="190" y1="51" x2="190" y2="55" stroke="rgba(150,150,150,0.5)" strokeWidth="0.5" />
        <line x1="192" y1="51" x2="192" y2="55" stroke="rgba(150,150,150,0.5)" strokeWidth="0.5" />
        
        {/* Front wheel */}
        <g>
          <circle cx="60" cy="60" r="14" fill="#1a1a1a" />
          <circle cx="60" cy="60" r="12" fill="#2d2d2d" />
          <circle cx="60" cy="60" r="10" fill="#1a1a1a" />
          {/* Wheel rim */}
          <circle cx="60" cy="60" r="7" fill="#4a4a4a" stroke="#666" strokeWidth="1" />
          <circle cx="60" cy="60" r="3" fill="#333" />
          {/* Spokes */}
          <g className="animate-wheel" style={{ transformOrigin: '60px 60px' }}>
            <line x1="60" y1="53" x2="60" y2="67" stroke="#888" strokeWidth="2" />
            <line x1="53" y1="60" x2="67" y2="60" stroke="#888" strokeWidth="2" />
            <line x1="55" y1="55" x2="65" y2="65" stroke="#888" strokeWidth="1.5" />
            <line x1="65" y1="55" x2="55" y2="65" stroke="#888" strokeWidth="1.5" />
          </g>
          {/* Tire tread highlight */}
          <circle cx="60" cy="60" r="13" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </g>
        
        {/* Rear wheel */}
        <g>
          <circle cx="160" cy="60" r="14" fill="#1a1a1a" />
          <circle cx="160" cy="60" r="12" fill="#2d2d2d" />
          <circle cx="160" cy="60" r="10" fill="#1a1a1a" />
          {/* Wheel rim */}
          <circle cx="160" cy="60" r="7" fill="#4a4a4a" stroke="#666" strokeWidth="1" />
          <circle cx="160" cy="60" r="3" fill="#333" />
          {/* Spokes */}
          <g className="animate-wheel" style={{ transformOrigin: '160px 60px' }}>
            <line x1="160" y1="53" x2="160" y2="67" stroke="#888" strokeWidth="2" />
            <line x1="153" y1="60" x2="167" y2="60" stroke="#888" strokeWidth="2" />
            <line x1="155" y1="55" x2="165" y2="65" stroke="#888" strokeWidth="1.5" />
            <line x1="165" y1="55" x2="155" y2="65" stroke="#888" strokeWidth="1.5" />
          </g>
          {/* Tire tread highlight */}
          <circle cx="160" cy="60" r="13" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </g>
        
        {/* Body highlights */}
        <path
          d="M55 30 L165 30 L165 32 L55 32 Z"
          fill="rgba(255,255,255,0.15)"
        />
        <path
          d="M35 48 L185 48 L185 50 L35 50 Z"
          fill="rgba(255,255,255,0.1)"
        />
      </svg>
    </div>
  );
};

export default AnimatedCar;
