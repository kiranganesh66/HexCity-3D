
import React from 'react';

interface HexCompassProps {
  currentSide: number;
  onSelectSide: (side: number) => void;
}

const HexCompass: React.FC<HexCompassProps> = ({ currentSide, onSelectSide }) => {
  const sides = [0, 1, 2, 3, 4, 5];
  
  // Calculate points for a hexagon segment
  // Radius: 50, Center: 50, 50
  const getSegmentPath = (index: number) => {
    const angleStart = (index * 60 - 30) * (Math.PI / 180);
    const angleEnd = ((index + 1) * 60 - 30) * (Math.PI / 180);
    
    const x1 = 50 + 45 * Math.cos(angleStart);
    const y1 = 50 + 45 * Math.sin(angleStart);
    const x2 = 50 + 45 * Math.cos(angleEnd);
    const y2 = 50 + 45 * Math.sin(angleEnd);
    
    return `M 50 50 L ${x1} ${y1} A 45 45 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="relative w-32 h-32 md:w-40 md:h-40 bg-black/40 backdrop-blur-md rounded-full p-2 border border-white/10 shadow-2xl">
      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
        {sides.map((side) => (
          <path
            key={side}
            d={getSegmentPath(side)}
            className={`cursor-pointer transition-all duration-300 stroke-black/20 stroke-1 ${
              currentSide === side 
                ? 'fill-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                : 'fill-zinc-800 hover:fill-zinc-700'
            }`}
            onClick={() => onSelectSide(side)}
          />
        ))}
        {/* Center cutout for a "ring" look */}
        <circle cx="50" cy="50" r="15" className="fill-black" />
        <text 
          x="50" 
          y="54" 
          textAnchor="middle" 
          className="fill-white text-[8px] font-bold uppercase tracking-tighter transform rotate-90 origin-center"
        >
          Side {currentSide + 1}
        </text>
      </svg>
      
      {/* Decorative Compass Lines */}
      <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 rounded-full scale-110"></div>
    </div>
  );
};

export default HexCompass;
