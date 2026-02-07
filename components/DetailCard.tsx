
import React from 'react';
import { MarkerData } from '../types';
import { X, Sword, Shield, Zap, Layers } from 'lucide-react';

interface DetailCardProps {
  marker: MarkerData | null;
  onClose: () => void;
}

const DetailCard: React.FC<DetailCardProps> = ({ marker, onClose }) => {
  if (!marker) return null;

  return (
    <div className="gold-gradient-border rounded-xl p-5 w-full max-w-sm shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">{marker.title}</h2>
          <span className="text-xs uppercase font-semibold text-amber-500 tracking-widest">District Point of Interest</span>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={20} className="text-white/60" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/5 p-3 rounded-lg flex items-center space-x-3">
          <Layers className="text-amber-500" size={18} />
          <div>
            <p className="text-[10px] uppercase text-white/40 font-bold">Level</p>
            <p className="text-lg font-semibold">{marker.level}</p>
          </div>
        </div>
        <div className="bg-white/5 p-3 rounded-lg flex items-center space-x-3">
          <Zap className="text-amber-500" size={18} />
          <div>
            <p className="text-[10px] uppercase text-white/40 font-bold">Element</p>
            <p className="text-lg font-semibold">{marker.element}</p>
          </div>
        </div>
        <div className="bg-white/5 p-3 rounded-lg flex items-center space-x-3">
          <Sword className="text-amber-500" size={18} />
          <div>
            <p className="text-[10px] uppercase text-white/40 font-bold">Attack</p>
            <p className="text-lg font-semibold">{marker.attack.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white/5 p-3 rounded-lg flex items-center space-x-3">
          <Shield className="text-amber-500" size={18} />
          <div>
            <p className="text-[10px] uppercase text-white/40 font-bold">Defense</p>
            <p className="text-lg font-semibold">{marker.defense.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button className="w-full bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-white font-bold py-3 rounded-lg transition-all active:scale-95 shadow-lg shadow-amber-900/20">
          ENTER DISTRICT
        </button>
      </div>
    </div>
  );
};

export default DetailCard;
