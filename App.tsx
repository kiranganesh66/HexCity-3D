
import React, { useState, useCallback } from 'react';
import CityMap from './components/CityMap';
import HexCompass from './components/HexCompass';
import DetailCard from './components/DetailCard';
import { MarkerData } from './types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentSide, setCurrentSide] = useState(0);
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

  const handleNext = useCallback(() => {
    setCurrentSide((prev) => (prev + 1) % 6);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSide((prev) => (prev - 1 + 6) % 6);
  }, []);

  const handleSelectSide = useCallback((side: number) => {
    setCurrentSide(side);
  }, []);

  const handleMarkerSelect = useCallback((marker: MarkerData) => {
    setSelectedMarker(marker);
    // Auto-rotate to the side of the marker if needed
    setCurrentSide(marker.sideIndex);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a0a0a] overflow-hidden text-white selection:bg-amber-500/30">
      {/* Header Overlay */}
      <header className="absolute top-0 left-0 w-full z-10 p-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-3xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 uppercase">
            HEXA<span className="text-amber-500">CITY</span>
          </h1>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] -mt-1">District Explorer v1.0</p>
        </div>
      </header>

      {/* Main Experience Layout */}
      <main className="relative flex-1 flex flex-col md:flex-row h-full">
        
        {/* Desktop Navigation / Compass Position (Top Right per requirements) */}
        <div className="absolute md:top-6 md:right-6 top-20 right-1/2 translate-x-1/2 md:translate-x-0 z-20 transition-all">
          <HexCompass currentSide={currentSide} onSelectSide={handleSelectSide} />
        </div>

        {/* 3D Map Viewport */}
        <div className="w-full flex-1 flex items-center justify-center min-h-[300px] md:min-h-[600px] bg-gradient-to-b from-black to-zinc-900">
          <CityMap 
            currentSide={currentSide} 
            onMarkerSelect={handleMarkerSelect} 
            selectedMarkerId={selectedMarker?.id || null} 
          />
        </div>

        {/* Manual Navigation Controls (Sticky per guidelines) */}
        <div className="absolute bottom-1/2 translate-y-1/2 w-full flex justify-between px-4 md:px-12 pointer-events-none z-10">
          <button 
            onClick={handlePrev}
            className="pointer-events-auto p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all hover:scale-110 text-white"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={handleNext}
            className="pointer-events-auto p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all hover:scale-110 text-white"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Detail Card Integration (Bottom for Mobile, Floating for Desktop) */}
        <div className="w-full md:w-auto md:absolute md:bottom-12 md:left-12 p-6 md:p-0 z-30 flex justify-center">
          <DetailCard 
            marker={selectedMarker} 
            onClose={() => setSelectedMarker(null)} 
          />
        </div>
      </main>

      {/* Footer Info */}
      <footer className="w-full p-4 text-center text-white/20 text-[10px] uppercase tracking-widest z-10 border-t border-white/5">
        &copy; 2024 DEXHIGH Assessment • Built with Three.js & Tailwind
      </footer>

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-900/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default App;
