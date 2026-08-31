import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapLocation } from "../../../types/geography";
import { getHubColor } from "../../../data/maps/absMapData";

export interface MapHubProps {
  hub: MapLocation;
  isActive?: boolean;
  isHovered?: boolean;
  onHover?: (hub: MapLocation | null) => void;
  onClick?: (hub: MapLocation) => void;
}

export const MapHub: React.FC<MapHubProps> = ({ hub, isActive, isHovered, onHover, onClick }) => {
  const reduce = useReducedMotion();
  const color = getHubColor(hub);
  const isAngola = hub.countryCode === "AGO";

  return (
    <g
      onMouseEnter={() => onHover?.(hub)}
      onMouseLeave={() => onHover?.(null)}
      onClick={() => onClick?.(hub)}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`${hub.name} - ${hub.role || hub.type}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(hub);
        }
      }}
    >
      {/* Pulsing rings */}
      {!reduce && (
        <>
          <motion.circle
            r={isAngola ? 14 : 10}
            fill="none"
            stroke={color}
            strokeWidth={isActive ? 1.5 : 1}
            initial={{ scale: 0.7, opacity: 0.7 }}
            animate={{
              scale: [1, 2.1, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{
              duration: isAngola ? 2.2 : 2.8,
              repeat: Infinity,
              ease: "easeOut",
              delay: Math.random() * 0.5,
            }}
            opacity={isActive || isHovered ? 1 : 0.5}
          />
          {!isAngola && (
            <motion.circle
              r={6}
              fill="none"
              stroke={color}
              strokeWidth={0.8}
              initial={{ scale: 0.8, opacity: 0.5 }}
              animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
            />
          )}
        </>
      )}

      {/* Outer glow */}
      <circle r={isAngola ? 7 : 5} fill={color} opacity={0.18} />

      {/* Core - outer ring */}
      <circle
        r={isAngola ? 5.5 : 4.2}
        fill={hub.isPrimaryHub ? "#050B18" : "#FFFFFF"}
        stroke={color}
        strokeWidth={isAngola ? 1.8 : 1.4}
        className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
      />

      {/* Inner dot */}
      <circle r={isAngola ? 2.2 : 1.8} fill={isAngola ? color : "#FFFFFF"} stroke={isAngola ? "#FFFFFF" : color} strokeWidth={0.8} />

      {/* Active halo */}
      {(isActive || isHovered) && (
        <motion.circle
          r={isAngola ? 9 : 7}
          fill="none"
          stroke={color}
          strokeWidth={1.2}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 0.25 }}
          strokeDasharray="3 3"
          opacity={0.7}
        />
      )}
    </g>
  );
};
