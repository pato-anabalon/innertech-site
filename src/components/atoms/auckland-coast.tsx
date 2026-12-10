import type { CSSProperties } from 'react';

import map from '@/data/auckland-map.json';

// The coastlines that carry a travelling pulse of light (the longest ones), and their colours.
const PULSED = 8;
const COLOURS = ['#73b8ff', '#f68a21', '#2e6bff', '#9daed8'];

// Auckland's coastline drawn in the hero's light: a soft halo, a fine line (each path marked
// `data-coast` so a section can draw it in), and pulses of light running along the longest stretches.
// Fills its box, which should keep the map's proportions.
export function AucklandCoast() {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${map.width} ${map.height}`}
      className="absolute inset-0 size-full overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke="#73b8ff" strokeWidth={7} opacity={0.1}>
        {map.coast.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
      <g stroke="#73b8ff" strokeWidth={1.6} opacity={0.6}>
        {map.coast.map((d, index) => (
          <path key={index} data-coast d={d} pathLength={1} strokeDasharray={1} />
        ))}
      </g>
      {map.coast.slice(0, PULSED).map((d, index) => (
        <g
          key={index}
          stroke={COLOURS[index % COLOURS.length]}
          style={
            {
              '--pulse-time': `${9 + ((index * 2.3) % 6)}s`,
              '--pulse-delay': `${-((index * 3.1) % 9)}s`
            } as CSSProperties
          }
        >
          <path d={d} className="route-pulse-halo" strokeWidth={8} opacity={0.35} pathLength={1} />
          <path d={d} className="route-pulse-core" strokeWidth={2.4} pathLength={1} />
        </g>
      ))}
    </svg>
  );
}
