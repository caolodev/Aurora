import { MapLocation } from '../../types/geography';

export function createMarkerElement(
  location: MapLocation,
  onClick: (loc: MapLocation) => void
): HTMLDivElement {
  const container = document.createElement('div');
  container.className = 'abs-map-marker-container group relative cursor-pointer outline-none';
  container.setAttribute('role', 'button');
  container.setAttribute('tabindex', '0');
  container.setAttribute('aria-label', `${location.name} - ${location.role || location.type}`);

  const isAngolaPort = location.countryCode === 'AGO' && location.type === 'port';
  const isPrimary = location.isPrimaryHub;

  // Outer Pulsing Radar Ring
  const pulseRing = document.createElement('div');
  pulseRing.className = `absolute -inset-2 rounded-full pointer-events-none ${
    isAngolaPort
      ? 'border border-[#D4AF37] animate-ping opacity-75'
      : isPrimary
      ? 'border border-[#38B6FF] animate-ping opacity-60'
      : 'border border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity'
  }`;
  container.appendChild(pulseRing);

  // Core Marker Node
  const coreNode = document.createElement('div');
  coreNode.className = `relative w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-125 shadow-lg ${
    isAngolaPort
      ? 'bg-[#D4AF37] border-2 border-[#050B18] shadow-[0_0_10px_rgba(212,175,55,0.8)]'
      : isPrimary
      ? 'bg-[#1E5EFF] border-2 border-[#38B6FF] shadow-[0_0_8px_rgba(56,182,255,0.7)]'
      : 'bg-[#0A1F44] border-2 border-[#38B6FF]'
  }`;

  // Inner Pin Center Dot
  const innerDot = document.createElement('div');
  innerDot.className = 'w-1.5 h-1.5 rounded-full bg-white';
  coreNode.appendChild(innerDot);
  container.appendChild(coreNode);

  // Floating Micro-Label
  const label = document.createElement('div');
  label.className =
    'absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono font-bold tracking-tight px-1.5 py-0.5 rounded-xs bg-[#050B18]/90 border border-white/20 text-white opacity-80 group-hover:opacity-100 group-hover:border-[#38B6FF] transition-all pointer-events-none drop-shadow-md';
  label.innerText = location.name.split(' ')[0] || location.name;
  container.appendChild(label);

  // Event Listeners
  container.addEventListener('click', (e) => {
    e.stopPropagation();
    onClick(location);
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(location);
    }
  });

  return container;
}
