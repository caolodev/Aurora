import React from 'react';
import { Plus, Minus, RotateCcw, Compass, Layers, Globe } from 'lucide-react';

export interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  showRoutes: boolean;
  onToggleRoutes: () => void;
  activeFilter: 'all' | 'ports' | 'international';
  onChangeFilter: (filter: 'all' | 'ports' | 'international') => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onReset,
  showRoutes,
  onToggleRoutes,
  activeFilter,
  onChangeFilter,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left font-mono">
      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-[#0A1F44]/90 backdrop-blur-md rounded-xs border border-white/10 shadow-lg">
        <button
          onClick={() => onChangeFilter('all')}
          className={`px-3 py-1.5 rounded-xs text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-[#1E5EFF] text-white shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          Todas as Localizações
        </button>

        <button
          onClick={() => onChangeFilter('ports')}
          className={`px-3 py-1.5 rounded-xs text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeFilter === 'ports'
              ? 'bg-[#D4AF37] text-[#050B18] font-bold shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          <span>Portos de Angola (Cabinda → Namibe)</span>
        </button>

        <button
          onClick={() => onChangeFilter('international')}
          className={`px-3 py-1.5 rounded-xs text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === 'international'
              ? 'bg-[#1E5EFF] text-white shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          Hubs Globais
        </button>
      </div>

      {/* Map Action Buttons */}
      <div className="flex items-center gap-2">
        {/* Toggle Routes Button */}
        <button
          onClick={onToggleRoutes}
          className={`px-3 py-1.5 rounded-xs text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
            showRoutes
              ? 'bg-[#38B6FF]/20 text-[#38B6FF] border-[#38B6FF]/50 shadow-[0_0_8px_rgba(56,182,255,0.3)]'
              : 'bg-[#0A1F44]/90 text-slate-400 border-white/10 hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Rotas Marítimas</span>
        </button>

        {/* Zoom & Reset Button Group */}
        <div className="flex items-center bg-[#0A1F44]/90 border border-white/10 rounded-xs overflow-hidden shadow-lg">
          <button
            onClick={onZoomIn}
            aria-label="Zoom in"
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 border-r border-white/10 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={onZoomOut}
            aria-label="Zoom out"
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 border-r border-white/10 transition-colors cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={onReset}
            aria-label="Reset view"
            title="Vista Global"
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
