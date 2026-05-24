import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl"
      >
        <defs>
          <linearGradient id="luxury-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C5A044" />
            <stop offset="25%" stopColor="#F6E4A8" />
            <stop offset="50%" stopColor="#8C7128" />
            <stop offset="75%" stopColor="#F6E4A8" />
            <stop offset="100%" stopColor="#C5A044" />
          </linearGradient>
        </defs>

        {/* Royal Monogram Frame */}
        <path
          d="M50 10 L85 50 L50 90 L15 50 Z"
          fill="none"
          stroke="url(#luxury-gold)"
          strokeWidth="1.5"
          className="drop-shadow-[0_0_15px_rgba(197,160,68,0.3)]"
        />
        <path
          d="M50 15 L80 50 L50 85 L20 50 Z"
          fill="#012E28"
          stroke="url(#luxury-gold)"
          strokeWidth="0.5"
          strokeDasharray="4 2"
          className="opacity-40"
        />

        {/* The 'M' - Majestic & Modern */}
        <path
          d="M32 65 V35 L50 53 L68 35 V65"
          stroke="white"
          strokeWidth="0.5"
          className="opacity-20"
        />
        <path
          d="M30 65 V35 L50 55 L70 35 V65"
          stroke="url(#luxury-gold)"
          strokeWidth="6"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fill="none"
          filter="url(#piston-bevel)"
        />

        {/* Emerald Solitaire Center */}
        <path
          d="M50 48 L54 52 L50 56 L46 52 Z"
          fill="#10B981"
          className="animate-pulse"
        />

        <defs>
          <filter id="piston-bevel" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="0.8" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="2" specularConstant="1" specularExponent="20" lightingColor="#ffffff" result="spec">
              <fePointLight x="-100" y="-100" z="300" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" />
            <feComposite in="SourceGraphic" k1="0" k2="1" k3="1" k4="0" operator="arithmetic" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

