import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ConnectionBeamProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  nodeRefs: React.MutableRefObject<(SVGCircleElement | null)[]>;
  cardRef: React.RefObject<HTMLDivElement | null>;
  selectedIndex: number;
}

interface Point {
  x: number;
  y: number;
}

function computeBeamPath(from: Point, to: Point): string {
  const midX = (from.x + to.x) / 2;
  const midY = Math.min(from.y, to.y) - 40;
  return `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
}

export default function ConnectionBeam({
  containerRef,
  nodeRefs,
  cardRef,
  selectedIndex,
}: ConnectionBeamProps) {
  const [path, setPath] = useState<string>('');
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const updatePath = useCallback(() => {
    const container = containerRef.current;
    const node = nodeRefs.current[selectedIndex];
    const card = cardRef.current;
    if (!container || !node || !card) {
      setPath('');
      return;
    }

    const containerRect = container.getBoundingClientRect();
    setDimensions({ width: containerRect.width, height: containerRect.height });

    const nodeRect = node.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const from: Point = {
      x: nodeRect.left + nodeRect.width / 2 - containerRect.left,
      y: nodeRect.top + nodeRect.height / 2 - containerRect.top,
    };
    const to: Point = {
      x: cardRect.left - containerRect.left,
      y: cardRect.top + cardRect.height / 2 - containerRect.top,
    };

    setPath(computeBeamPath(from, to));
  }, [containerRef, nodeRefs, cardRef, selectedIndex]);

  useEffect(() => {
    updatePath();
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(updatePath);
    observer.observe(container);
    window.addEventListener('resize', updatePath);

    const raf = requestAnimationFrame(updatePath);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePath);
      cancelAnimationFrame(raf);
    };
  }, [updatePath, containerRef, selectedIndex]);

  if (!path || dimensions.width === 0) return null;

  return (
    <svg
      className="absolute inset-0 pointer-events-none z-10 overflow-visible"
      width={dimensions.width}
      height={dimensions.height}
      aria-hidden
    >
      <defs>
        <filter id="beamGlow">
          <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#d97706" floodOpacity="0.5" />
        </filter>
      </defs>
      <motion.path
        key={selectedIndex}
        d={path}
        fill="none"
        stroke="#d97706"
        strokeWidth={2}
        strokeLinecap="round"
        filter="url(#beamGlow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      />
      <motion.circle
        key={`dot-${selectedIndex}`}
        r={4}
        fill="#fbbf24"
        filter="url(#beamGlow)"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1] }}
        transition={{ duration: 0.6, delay: 0.3 }}
        style={{
          offsetPath: `path('${path}')`,
          offsetDistance: '100%',
        }}
      />
    </svg>
  );
}
