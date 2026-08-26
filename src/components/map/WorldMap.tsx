import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as maplibregl from 'maplibre-gl';
import { Map as MapLibreMap, Marker, Popup, StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { createRoot, Root } from 'react-dom/client';
import { MapLocation, MapRoute, Market } from '../../types/geography';
import { MAP_LOCATIONS } from '../../data/geography/locations';
import { MAP_ROUTES } from '../../data/geography/routes';
import { MARKETS_DATA } from '../../data/geography/markets';
import { createMarkerElement } from './MapMarker';
import { MapPopup } from './MapPopup';
import { MapControls } from './MapControls';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { Radio, Compass, Globe, Anchor } from 'lucide-react';

export interface WorldMapProps {
  locations?: MapLocation[];
  routes?: MapRoute[];
  markets?: Market[];
  showRoutes?: boolean;
  interactive?: boolean;
  className?: string;
  onLocationSelect?: (location: MapLocation | null) => void;
}

// Generate smooth curved geodesic / great-circle arc points between two coordinates
function generateCurvedRoute(from: [number, number], to: [number, number], numPoints = 50): [number, number][] {
  const [lng1, lat1] = from;
  const [lng2, lat2] = to;

  const points: [number, number][] = [];
  const midLng = (lng1 + lng2) / 2;
  const midLat = (lat1 + lat2) / 2;
  
  // Arch factor perpendicular to the line
  const dist = Math.sqrt(Math.pow(lng2 - lng1, 2) + Math.pow(lat2 - lat1, 2));
  const arcHeight = Math.min(18, dist * 0.18);

  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    // Quadratic bezier curve interpolation
    const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * midLng + t * t * lng2;
    const baseLat = (1 - t) * lat1 + t * lat2;
    const offset = Math.sin(t * Math.PI) * arcHeight;
    const lat = baseLat + offset;
    points.push([lng, lat]);
  }

  return points;
}

// Free dark luxury base vector style
const DARK_LUXURY_MAP_STYLE: StyleSpecification = {
  version: 8,
  name: 'ABS Luxury Dark Map',
  sources: {
    'osm-tiles': {
      type: 'raster',
      tiles: [
        'https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      attribution: '&copy; CartoDB &copy; OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        'background-color': '#050B18',
      },
    },
    {
      id: 'osm-tiles-layer',
      type: 'raster',
      source: 'osm-tiles',
      minzoom: 0,
      maxzoom: 19,
      paint: {
        'raster-opacity': 0.85,
        'raster-brightness-max': 0.9,
        'raster-contrast': 0.15,
        'raster-saturation': -0.3,
      },
    },
  ],
};

export const WorldMap: React.FC<WorldMapProps> = ({
  locations = MAP_LOCATIONS,
  routes = MAP_ROUTES,
  markets = MARKETS_DATA,
  showRoutes: initialShowRoutes = true,
  interactive = true,
  className = '',
  onLocationSelect,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const popupRef = useRef<Popup | null>(null);
  const popupRootRef = useRef<Root | null>(null);

  const prefersReduced = usePrefersReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [showRoutes, setShowRoutes] = useState(initialShowRoutes);
  const [activeFilter, setActiveFilter] = useState<'all' | 'ports' | 'international'>('all');
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  // Filter locations based on active filter tab
  const filteredLocations = useMemo(() => {
    if (activeFilter === 'ports') {
      return locations.filter((l) => l.countryCode === 'AGO' && l.type === 'port');
    }
    if (activeFilter === 'international') {
      return locations.filter((l) => l.countryCode !== 'AGO');
    }
    return locations;
  }, [locations, activeFilter]);

  // Handle Location Click & Camera Flying
  const handleLocationClick = useCallback(
    (location: MapLocation) => {
      setSelectedLocation(location);
      onLocationSelect?.(location);

      if (!mapRef.current) return;

      const map = mapRef.current;
      const isMobile = window.innerWidth < 768;
      const targetZoom = location.countryCode === 'AGO' ? (isMobile ? 6 : 7) : isMobile ? 4.5 : 5.5;

      if (prefersReduced) {
        map.jumpTo({ center: location.coordinates, zoom: targetZoom });
      } else {
        map.flyTo({
          center: location.coordinates,
          zoom: targetZoom,
          speed: 1.2,
          curve: 1.4,
          essential: true,
        });
      }

      // Open MapLibre Popup
      if (popupRef.current) {
        popupRef.current.remove();
      }

      const popupNode = document.createElement('div');
      popupRef.current = new maplibregl.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: [0, -15],
        className: 'abs-luxury-popup',
      })
        .setLngLat(location.coordinates)
        .setDOMContent(popupNode)
        .addTo(map);

      // Render React Popup component into popup DOM node
      if (popupRootRef.current) {
        popupRootRef.current.unmount();
      }
      popupRootRef.current = createRoot(popupNode);
      popupRootRef.current.render(
        <MapPopup
          location={location}
          onClose={() => {
            popupRef.current?.remove();
            setSelectedLocation(null);
            onLocationSelect?.(null);
          }}
        />
      );
    },
    [onLocationSelect, prefersReduced]
  );

  // Initialize MapLibre
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    try {
      const isMobile = window.innerWidth < 768;
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: DARK_LUXURY_MAP_STYLE,
        center: [14.0, 5.0], // Centered gracefully between Atlantic, Africa and Europe
        zoom: isMobile ? 1.4 : 2.2,
        minZoom: 1.2,
        maxZoom: 14,
        interactive: interactive,
        attributionControl: false,
      });

      mapRef.current = map;

      map.on('load', () => {
        setIsLoaded(true);

        // Add Maritime Routes GeoJSON Layer
        const routesGeoJSON: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: routes.map((r) => ({
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: generateCurvedRoute(r.from, r.to),
            },
            properties: {
              id: r.id,
              name: r.name,
              color: r.color || '#38B6FF',
            },
          })),
        };

        map.addSource('abs-routes', {
          type: 'geojson',
          data: routesGeoJSON,
        });

        // Background Glow Line
        map.addLayer({
          id: 'abs-routes-glow',
          type: 'line',
          source: 'abs-routes',
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
            visibility: initialShowRoutes ? 'visible' : 'none',
          },
          paint: {
            'line-color': ['get', 'color'],
            'line-width': 4,
            'line-opacity': 0.25,
            'line-blur': 3,
          },
        });

        // Core Route Line
        map.addLayer({
          id: 'abs-routes-core',
          type: 'line',
          source: 'abs-routes',
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
            visibility: initialShowRoutes ? 'visible' : 'none',
          },
          paint: {
            'line-color': ['get', 'color'],
            'line-width': 1.8,
            'line-opacity': 0.85,
            'line-dasharray': [3, 2],
          },
        });
      });

      map.on('error', (e) => {
        console.warn('MapLibre notice:', e);
      });
    } catch (err) {
      console.error('Failed to initialize MapLibre GL:', err);
      setMapError('Não foi possível carregar o motor gráfico do mapa.');
    }

    return () => {
      if (popupRootRef.current) {
        popupRootRef.current.unmount();
        popupRootRef.current = null;
      }
      if (popupRef.current) {
        popupRef.current.remove();
        popupRef.current = null;
      }
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [interactive, initialShowRoutes, routes]);

  // Update Markers whenever filteredLocations change
  useEffect(() => {
    if (!mapRef.current || !isLoaded) return;

    const map = mapRef.current;

    // Clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Add new markers
    filteredLocations.forEach((location) => {
      const el = createMarkerElement(location, handleLocationClick);
      const marker = new maplibregl.Marker({
        element: el,
        anchor: 'center',
      })
        .setLngLat(location.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [filteredLocations, isLoaded, handleLocationClick]);

  // Update Route Visibility Layer
  useEffect(() => {
    if (!mapRef.current || !isLoaded) return;
    const map = mapRef.current;
    const visibility = showRoutes ? 'visible' : 'none';

    if (map.getLayer('abs-routes-glow')) {
      map.setLayoutProperty('abs-routes-glow', 'visibility', visibility);
    }
    if (map.getLayer('abs-routes-core')) {
      map.setLayoutProperty('abs-routes-core', 'visibility', visibility);
    }
  }, [showRoutes, isLoaded]);

  // Controls Handlers
  const handleZoomIn = () => {
    mapRef.current?.zoomIn({ duration: 300 });
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut({ duration: 300 });
  };

  const handleResetView = () => {
    setSelectedLocation(null);
    popupRef.current?.remove();
    onLocationSelect?.(null);
    const isMobile = window.innerWidth < 768;
    mapRef.current?.flyTo({
      center: [14.0, 5.0],
      zoom: isMobile ? 1.4 : 2.2,
      duration: 1200,
    });
  };

  return (
    <div className={`relative w-full rounded-sm overflow-hidden bg-[#050B18] text-white border border-blue-900/50 shadow-2xl hairline-light ${className}`}>
      {/* Top Controls Bar */}
      <div className="relative z-20 border-b border-white/10 bg-[#0A1F44]/95 backdrop-blur-md p-4 sm:p-5">
        <MapControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={handleResetView}
          showRoutes={showRoutes}
          onToggleRoutes={() => setShowRoutes((prev) => !prev)}
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
        />
      </div>

      {/* MapLibre Canvas Container */}
      <div className="relative w-full aspect-[21/10] min-h-[460px] sm:min-h-[540px] lg:min-h-[620px] bg-[#050B18] overflow-hidden">
        {/* Loading Spinner */}
        {!isLoaded && !mapError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050B18] gap-3 font-mono">
            <div className="w-8 h-8 rounded-full border-2 border-[#1E5EFF] border-t-transparent animate-spin" />
            <span className="text-xs text-[#38B6FF] tracking-widest uppercase">
              A carregar telemetria global...
            </span>
          </div>
        )}

        {/* Error Fallback */}
        {mapError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050B18] p-6 text-center">
            <p className="text-sm text-rose-400 font-mono mb-2">{mapError}</p>
            <p className="text-xs text-slate-400">Verifique a ligação à internet para carregar os mapas globais.</p>
          </div>
        )}

        <div ref={mapContainerRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* Bottom Telemetry Footer */}
      <div className="relative z-20 border-t border-white/10 bg-[#0A1F44]/95 backdrop-blur-md p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left font-mono">
        <div className="space-y-1">
          <span className="text-[10px] uppercase text-slate-400">Presença Nacional</span>
          <div className="text-sm font-bold text-[#D4AF37] flex items-center gap-1.5">
            <Anchor className="w-4 h-4" />
            <span>6 Portos Estratégicos</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] uppercase text-slate-400">Hubs Internacionais</span>
          <div className="text-sm font-bold text-[#38B6FF] flex items-center gap-1.5">
            <Globe className="w-4 h-4" />
            <span>5 Centros Globais</span>
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] uppercase text-slate-400">Rotas Marítimas</span>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#1E5EFF]" />
            <span>7 Corredores Regulares</span>
          </div>
        </div>

        <div className="space-y-1 sm:text-right">
          <span className="text-[10px] uppercase text-slate-400">Regime Operacional</span>
          <div className="text-sm font-bold text-emerald-400 flex items-center sm:justify-end gap-1.5">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>24/7/365 Standby</span>
          </div>
        </div>
      </div>
    </div>
  );
};
