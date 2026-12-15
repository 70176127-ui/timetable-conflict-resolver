import React from 'react';
import { Conflict, CourseSession } from '../types/timetable';

interface ConflictGraphSvgProps {
  sessions: CourseSession[];
  conflicts: Conflict[];
}

export const ConflictGraphSvg: React.FC<ConflictGraphSvgProps> = ({
  sessions,
  conflicts,
}) => {
  if (conflicts.length === 0) {
    return (
      <div
        style={{
          padding: '28px 16px',
          textAlign: 'center',
          color: 'var(--ok)',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
        }}
      >
        Constraint Graph has 0 active conflict edges.
      </div>
    );
  }

  const sessionMap = new Map(sessions.map((s) => [s.id, s]));
  const involvedIds = Array.from(new Set(conflicts.flatMap((c) => c.sessionIds))).slice(0, 14);

  const width = 560;
  const height = 270;
  const cx = width / 2;
  const cy = height / 2;
  const rx = 200;
  const ry = 95;

  const coords = new Map<string, { x: number; y: number }>();
  involvedIds.forEach((id, i) => {
    const angle = (i / involvedIds.length) * Math.PI * 2 - Math.PI / 2;
    coords.set(id, {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
    });
  });

  const edgeColor: Record<Conflict['type'], string> = {
    room: '#b91c1c',
    instructor: '#1d4ed8',
    section: '#7c2d12',
    room_override: '#b45309',
    jummah_break: '#9a3412',
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-label="CSP Constraint Graph"
    >
      {/* Edges */}
      {conflicts.map((c) => {
        if (c.sessionIds.length === 1) {
          const p = coords.get(c.sessionIds[0]);
          if (!p) return null;
          return (
            <circle
              key={c.id}
              cx={p.x}
              cy={p.y}
              r={18}
              fill="none"
              stroke={edgeColor[c.type]}
              strokeDasharray="3 2"
              strokeWidth="1.5"
            />
          );
        }
        const a = coords.get(c.sessionIds[0]);
        const b = coords.get(c.sessionIds[1]);
        if (!a || !b) return null;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        return (
          <g key={c.id}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={edgeColor[c.type]}
              strokeWidth="1.75"
              opacity="0.85"
            />
            <rect x={mx - 22} y={my - 7} width="44" height="14" rx="2" fill="#ffffff" stroke={edgeColor[c.type]} strokeWidth="0.7" />
            <text
              x={mx}
              y={my + 3}
              textAnchor="middle"
              fontSize="8"
              fontFamily="IBM Plex Mono, monospace"
              fill={edgeColor[c.type]}
            >
              {c.type === 'room_override' ? 'NOTE' : c.type.toUpperCase().slice(0, 6)}
            </text>
          </g>
        );
      })}

      {/* Nodes */}
      {involvedIds.map((id) => {
        const s = sessionMap.get(id);
        const p = coords.get(id);
        if (!s || !p) return null;
        const shortCourse = s.courseTitle
          .split(' ')
          .filter((w) => w.length > 2)
          .slice(0, 2)
          .map((w) => w.slice(0, 4))
          .join(' ');
        return (
          <g key={id}>
            <circle cx={p.x} cy={p.y} r={14} fill="#fef2f2" stroke="#b91c1c" strokeWidth="1.5" />
            <text
              x={p.x}
              y={p.y + 3}
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#14181f"
            >
              {s.day.slice(0, 2)}:{s.startSlot}
            </text>
            <text
              x={p.x}
              y={p.y + 24}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="IBM Plex Sans, sans-serif"
              fill="#525b69"
            >
              {shortCourse} ({s.sectionLabel.replace(' Sec ', ' ')})
            </text>
          </g>
        );
      })}
    </svg>
  );
};
