import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CX,
  CY,
  LEO_RADIUS,
  nodePosition,
  orbitalEconomy2026,
  type OrbitalOperator,
} from '../data/orbitalEconomy2026';
import { formatNumber } from '../lib/utils';

const VIEWBOX = 520;
const MEO_RADIUS = 240;
const GEO_RADIUS = 300;

interface OrbitalRingsProps {
  selectedIndex: number;
  onSelect: (index: number) => void;
  nodeRefs: React.MutableRefObject<(SVGCircleElement | null)[]>;
}

function SatelliteTicks() {
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 360) / 24;
    const rad = (angle * Math.PI) / 180;
    const innerR = LEO_RADIUS - 4;
    const outerR = LEO_RADIUS + 4;
    return {
      x1: CX + innerR * Math.cos(rad),
      y1: CY + innerR * Math.sin(rad),
      x2: CX + outerR * Math.cos(rad),
      y2: CY + outerR * Math.sin(rad),
    };
  });

  return (
    <g opacity={0.2}>
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="#d97706"
          strokeWidth={1}
        />
      ))}
    </g>
  );
}

function OrbitNode({
  operator,
  index,
  isActive,
  onSelect,
  nodeRef,
}: {
  operator: OrbitalOperator;
  index: number;
  isActive: boolean;
  onSelect: (index: number) => void;
  nodeRef: (el: SVGCircleElement | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const pos = nodePosition(operator.angleDeg);

  return (
    <g
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isActive && (
        <motion.circle
          cx={pos.x}
          cy={pos.y}
          r={14}
          fill="none"
          stroke="#f59e0b"
          strokeWidth={1.5}
          className="animate-gold-pulse"
          style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
        />
      )}
      <motion.circle
        ref={nodeRef}
        data-node-index={index}
        cx={pos.x}
        cy={pos.y}
        r={isActive ? 8 : 6}
        fill="#d97706"
        stroke="#fef3c7"
        strokeWidth={2}
        className="cursor-pointer gold-glow"
        whileHover={{ scale: 1.3 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onSelect(index)}
        style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
      />
      {(hovered || isActive) && (
        <motion.g
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <rect
            x={pos.x - 72}
            y={pos.y - 38}
            width={144}
            height={32}
            rx={4}
            fill="white"
            stroke="#fcd34d"
            strokeWidth={1}
            filter="drop-shadow(0 2px 6px rgba(217,119,6,0.15))"
          />
          <text
            x={pos.x}
            y={pos.y - 24}
            textAnchor="middle"
            className="text-[9px] font-semibold fill-amber-800"
          >
            {operator.operator}
          </text>
          <text
            x={pos.x}
            y={pos.y - 12}
            textAnchor="middle"
            className="text-[8px] font-light fill-slate-500"
          >
            {formatNumber(operator.satsDeployed)} deployed
          </text>
        </motion.g>
      )}
    </g>
  );
}

export default function OrbitalRings({
  selectedIndex,
  onSelect,
  nodeRefs,
}: OrbitalRingsProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-3 pb-1">
        <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-[0.2em]">
          Orbital Topology
        </p>
        <p className="text-xs font-light text-slate-500 mt-0.5">
          Top-down view · Click a constellation node on the LEO ring
        </p>
      </div>
      <div className="flex-1 flex items-center justify-center p-2 min-h-[360px]">
        <svg
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          className="w-full max-w-[520px] h-auto"
          aria-label="Orbital rings map"
        >
          <defs>
            <radialGradient id="earthGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="60%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#d97706" stopOpacity={0.3} />
            </radialGradient>
            <filter id="goldShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#d97706" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* GEO ring */}
          <g className="animate-orbit-spin" style={{ transformOrigin: `${CX}px ${CY}px` }}>
            <circle
              cx={CX}
              cy={CY}
              r={GEO_RADIUS}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={1}
              strokeDasharray="6 8"
              opacity={0.7}
            />
          </g>

          {/* MEO ring */}
          <g
            className="animate-orbit-spin"
            style={{ transformOrigin: `${CX}px ${CY}px`, animationDirection: 'reverse', animationDuration: '90s' }}
          >
            <circle
              cx={CX}
              cy={CY}
              r={MEO_RADIUS}
              fill="none"
              stroke="#fcd34d"
              strokeWidth={1.5}
              opacity={0.5}
            />
          </g>

          {/* LEO ring */}
          <g className="animate-orbit-spin" style={{ transformOrigin: `${CX}px ${CY}px`, animationDuration: '60s' }}>
            <circle
              cx={CX}
              cy={CY}
              r={LEO_RADIUS}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2}
            />
            <SatelliteTicks />
          </g>

          {/* Earth */}
          <circle cx={CX} cy={CY} r={48} fill="url(#earthGrad)" stroke="#d97706" strokeWidth={1.5} filter="url(#goldShadow)" />
          <text
            x={CX}
            y={CY + 4}
            textAnchor="middle"
            className="text-[10px] font-bold fill-amber-800"
          >
            EARTH
          </text>

          {/* Orbit labels */}
          <text x={CX + LEO_RADIUS + 12} y={CY + 4} className="text-[9px] font-semibold fill-amber-600">
            LEO
          </text>
          <text x={CX + MEO_RADIUS + 12} y={CY + 4} className="text-[9px] font-light fill-amber-500/70">
            MEO
          </text>
          <text x={CX + GEO_RADIUS + 12} y={CY + 4} className="text-[9px] font-light fill-slate-400">
            GEO
          </text>

          {/* Interactive nodes */}
          {orbitalEconomy2026.map((op, i) => (
            <OrbitNode
              key={op.id}
              operator={op}
              index={i}
              isActive={selectedIndex === i}
              onSelect={onSelect}
              nodeRef={(el) => {
                nodeRefs.current[i] = el;
              }}
            />
          ))}

          {/* Legend */}
          <g transform="translate(24, 420)">
            <rect x={0} y={0} width={168} height={72} fill="white" stroke="#e2e8f0" strokeWidth={1} rx={2} opacity={0.95} />
            <text x={10} y={16} className="text-[8px] font-semibold fill-slate-600 uppercase tracking-wider">
              Altitude Bands
            </text>
            {[
              { label: 'LEO · 160–2,000 km', color: '#f59e0b' },
              { label: 'MEO · 2,000–35,786 km', color: '#fcd34d' },
              { label: 'GEO · 35,786 km', color: '#cbd5e1' },
            ].map((item, i) => (
              <g key={item.label} transform={`translate(10, ${26 + i * 14})`}>
                <circle cx={4} cy={0} r={3} fill={item.color} />
                <text x={14} y={4} className="text-[8px] font-light fill-slate-500">
                  {item.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
