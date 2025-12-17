import React from 'react';

export const Crosshair: React.FC = () => {
  return (
    <div className="absolute top-1/2 left-1/2 w-5 h-5 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
       <svg height="20" width="20" className="opacity-80">
          <line x1="10" y1="0" x2="10" y2="20" stroke="white" strokeWidth="2" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="white" strokeWidth="2" />
       </svg>
    </div>
  );
};
