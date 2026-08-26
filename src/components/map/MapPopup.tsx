import React from 'react';
import { MapLocation } from '../../types/geography';
import { Anchor, Building2, Warehouse, Users, Phone, Mail, CheckCircle2, Radio, X } from 'lucide-react';

export interface MapPopupProps {
  location: MapLocation;
  onClose?: () => void;
}

export const MapPopup: React.FC<MapPopupProps> = ({ location, onClose }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'port':
        return <Anchor className="w-4 h-4 text-[#D4AF37]" />;
      case 'office':
        return <Building2 className="w-4 h-4 text-[#38B6FF]" />;
      case 'warehouse':
        return <Warehouse className="w-4 h-4 text-[#1E5EFF]" />;
      default:
        return <Users className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="w-[320px] max-w-[90vw] bg-[#0A1F44] text-white p-5 rounded-xs shadow-2xl border border-[#38B6FF]/40 text-left font-sans relative overflow-hidden select-none hairline-light corner-ticks">
      {/* Blueprint grid subtle background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between gap-3 border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xs bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            {getTypeIcon(location.type)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38B6FF]">
                {location.countryCode} · {location.type.toUpperCase()}
              </span>
            </div>
            <h4 className="text-sm font-bold text-white leading-tight">
              {location.name}
            </h4>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="text-slate-400 hover:text-white p-1 rounded-xs hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Role / Headline */}
      {location.role && (
        <div className="relative z-10 text-xs font-mono font-semibold text-[#D4AF37] mb-2">
          {location.role}
        </div>
      )}

      {/* Description */}
      <p className="relative z-10 text-xs text-slate-300 leading-relaxed font-normal mb-3">
        {location.description}
      </p>

      {/* Facilities Checklist */}
      {location.facilities && location.facilities.length > 0 && (
        <div className="relative z-10 space-y-1.5 border-t border-white/10 pt-2.5 mb-3">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
            RECURSOS & INSTALAÇÕES:
          </span>
          <div className="space-y-1 text-[11px] text-slate-200 font-mono">
            {location.facilities.slice(0, 3).map((facility, idx) => (
              <div key={idx} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-tight">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact & Status Footer */}
      <div className="relative z-10 border-t border-white/10 pt-2.5 space-y-2">
        {location.contact && (
          <div className="space-y-1 text-[10.5px] text-slate-300 font-mono">
            {location.contact.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-slate-400" />
                <span>{location.contact.phone}</span>
              </div>
            )}
            {location.contact.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#38B6FF]" />
                <span className="text-[#38B6FF] font-bold">{location.contact.email}</span>
              </div>
            )}
          </div>
        )}

        {location.activeOperations !== undefined && (
          <div className="flex items-center justify-between pt-1">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>{location.activeOperations} Movimentações Ativas</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
