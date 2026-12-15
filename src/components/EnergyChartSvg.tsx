import React from 'react';
import { EnergyPoint } from '../types/timetable';

interface EnergyChartSvgProps {
  history: EnergyPoint[];
}

export const EnergyChartSvg: React.FC<EnergyChartSvgProps> = ({ history }) => {
  if (history.length === 0) return null;

  const width = 560;
  const height = 190;
  const pad = { top: 18, right: 20, bottom: 30, left: 44 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const maxStep = Math.max(1, history[history.length - 1].step);
  const maxHard = Math.max(1, ...history.map((p) => p.hard));
  const maxTotal = Math.max(1, ...history.map((p) => p.total));

  const x = (step: number) => pad.left + (step / maxStep) * innerW;
  const yHard = (hard: number) => pad.top + innerH - (hard / maxHard) * innerH;
  const yTotal = (total: number) => pad.top + innerH - (total / maxTotal) * innerH;

  const hardPath = history
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.step).toFixed(1)} ${yHard(p.hard).toFixed(1)}`)
    .join(' ');

  const totalPath = history
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.step).toFixed(1)} ${yTotal(p.total).toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-label="Conflict Energy Convergence Chart"
    >
      {/* Gridlines */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const yPos = pad.top + innerH * (1 - t);
        const val = Math.round(maxHard * t);
        return (
          <g key={t}>
            <line
              x1={pad.left}
              y1={yPos}
              x2={width - pad.right}
              y2={yPos}
              stroke="#e5e0d5"
              strokeDasharray="3 3"
            />
            <text
              x={pad.left - 8}
              y={yPos + 4}
              textAnchor="end"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              fill="#6b7280"
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* Axes */}
      <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + innerH} stroke="#9ca3af" />
      <line
        x1={pad.left}
        y1={pad.top + innerH}
        x2={width - pad.right}
        y2={pad.top + innerH}
        stroke="#9ca3af"
      />

      {/* Total Energy Line */}
      <path d={totalPath} fill="none" stroke="#93c5fd" strokeWidth="1.75" />

      {/* Hard Conflicts Line */}
      <path d={hardPath} fill="none" stroke="#b91c1c" strokeWidth="2.25" />

      {history.map((p, i) => (
        <circle
          key={i}
          cx={x(p.step)}
          cy={yHard(p.hard)}
          r={history.length > 30 ? 2 : 3.2}
          fill={p.hard === 0 ? '#15803d' : '#b91c1c'}
        />
      ))}

      {/* Labels */}
      <text
        x={pad.left + innerW / 2}
        y={height - 6}
        textAnchor="middle"
        fontSize="10"
        fontFamily="IBM Plex Mono, monospace"
        fill="#525b69"
      >
        Solver Step (0 → {maxStep})
      </text>

      {/* Legend */}
      <g transform={`translate(${width - 210}, 10)`}>
        <line x1="0" y1="0" x2="14" y2="0" stroke="#b91c1c" strokeWidth="2.2" />
        <text x="18" y="3" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#14181f">
          Hard Conflicts
        </text>
        <line x1="112" y1="0" x2="126" y2="0" stroke="#93c5fd" strokeWidth="2" />
        <text x="130" y="3" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#525b69">
          Total Energy
        </text>
      </g>
    </svg>
  );
};
