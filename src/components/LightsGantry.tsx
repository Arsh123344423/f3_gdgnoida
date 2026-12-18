import React from 'react';

interface LightsGantryProps {
  lightsLit: number;
  size?: 'compact' | 'xl';
}

export function LightsGantry({ lightsLit, size = 'compact' }: LightsGantryProps) {
  return (
    <div className={`lights-gantry ${size === 'xl' ? 'xl' : ''}`} aria-label={`Start lights ${lightsLit} of 5`}>
      {[1, 2, 3, 4, 5].map((idx) => (
        <div key={idx} className={`light-pod ${idx <= lightsLit ? 'lit' : ''}`}>
          {size === 'xl' ? <div className="light-bulb" /> : null}
          <div className="light-bulb active" />
        </div>
      ))}
    </div>
  );
}
