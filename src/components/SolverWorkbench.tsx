import React, { useState } from 'react';
import { Play, Check, RotateCcw, Cpu } from 'lucide-react';
import { detectConflicts } from '../engine/conflictDetector';
import { solveTimetable } from '../engine/cspSolver';
import {
  CourseSession,
  SolverAlgorithm,
  SolverOptions,
  SolverResult,
} from '../types/timetable';
import { formatSlotRange } from '../utils/time';
import { ConflictGraphSvg } from './ConflictGraphSvg';
import { EnergyChartSvg } from './EnergyChartSvg';

interface SolverWorkbenchProps {
  sessions: CourseSession[];
  onApplySolution: (updated: CourseSession[], movedIds: string[]) => void;
  onResetOriginal: () => void;
}

const ALGORITHMS: { id: SolverAlgorithm; name: string; desc: string }[] = [
  {
    id: 'csp-backtracking',
    name: 'CSP Backtracking (MRV + Forward Checking + LCV)',
    desc: 'Exact constraint satisfaction solver. Orders conflicted variables by Minimum Remaining Values and selects Least Constraining Value placements to minimize schedule disruption.',
  },
  {
    id: 'min-conflicts',
    name: 'Min-Conflicts Local Search',
    desc: 'Iterative repair heuristic (Russell & Norvig). Greedily relocates conflicted sessions to the (day, slot, room) tuple with fewest constraint violations and minimal drift.',
  },
  {
    id: 'simulated-annealing',
    name: 'Simulated Annealing Metaheuristic',
    desc: 'Probabilistic energy minimization with geometric cooling schedule T(k) = 120 × 0.94^k. Escapes local minima on tightly coupled room/faculty chains.',
  },
];

export const SolverWorkbench: React.FC<SolverWorkbenchProps> = ({
  sessions,
  onApplySolution,
  onResetOriginal,
}) => {
  const [options, setOptions] = useState<SolverOptions>({
    algorithm: 'csp-backtracking',
    allowCrossDay: true,
    respectJummahBreak: true,
    preferOriginalRoom: true,
    maxIterations: 150,
  });

  const [result, setResult] = useState<SolverResult | null>(null);
  const [applied, setApplied] = useState(false);

  const liveSummary = detectConflicts(sessions, options.respectJummahBreak);

  const handleRun = () => {
    const res = solveTimetable(sessions, options);
    setResult(res);
    setApplied(false);
  };

  const handleApply = () => {
    if (!result) return;
    const movedIds = result.moves.map((m) => m.sessionId);
    onApplySolution(result.updatedSessions, movedIds);
    setApplied(true);
  };

  return (
    <div className="solver-grid">
      {/* Left Configuration Column */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            <Cpu size={15} /> Solver Configuration
          </h2>
        </div>
        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="kpi-label">Select AI Algorithm</span>
            {ALGORITHMS.map((algo) => (
              <button
                key={algo.id}
                type="button"
                className={`algo-option ${options.algorithm === algo.id ? 'selected' : ''}`}
                onClick={() => setOptions({ ...options, algorithm: algo.id })}
              >
                <span style={{ fontWeight: 600, fontSize: 13 }}>{algo.name}</span>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{algo.desc}</span>
              </button>
            ))}
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <span className="kpi-label">Constraint Policy</span>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={options.allowCrossDay}
                onChange={(e) => setOptions({ ...options, allowCrossDay: e.target.checked })}
              />
              Allow cross-day relocation if same day is saturated
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={options.respectJummahBreak}
                onChange={(e) =>
                  setOptions({ ...options, respectJummahBreak: e.target.checked })
                }
              />
              Enforce Friday Jummah Break (13:00–14:00)
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={options.preferOriginalRoom}
                onChange={(e) =>
                  setOptions({ ...options, preferOriginalRoom: e.target.checked })
                }
              />
              Penalize room changes (min-perturbation objective)
            </label>

            <div className="field" style={{ marginTop: 4 }}>
              <label>Max Search Iterations</label>
              <input
                type="number"
                className="input mono"
                min={20}
                max={600}
                value={options.maxIterations}
                onChange={(e) =>
                  setOptions({ ...options, maxIterations: Number(e.target.value) || 150 })
                }
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
            <button type="button" className="btn btn-accent" onClick={handleRun}>
              <Play size={14} /> Run AI Conflict Resolver
            </button>
            {result && !applied && result.moves.length > 0 && (
              <button type="button" className="btn btn-ok" onClick={handleApply}>
                <Check size={14} /> Apply {result.moves.length} Resolution(s) to Timetable
              </button>
            )}
            <button
              type="button"
              className="btn"
              onClick={() => {
                onResetOriginal();
                setResult(null);
                setApplied(false);
              }}
            >
              <RotateCcw size={14} /> Reset to PDF v1.9 Baseline
            </button>
          </div>
        </div>
      </div>

      {/* Right Results Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Telemetry Strip */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Solver Diagnostics & Constraint Graph</h2>
            {result && (
              <span className={`tag ${result.solved ? 'ok' : 'warn'}`}>
                {result.solved ? 'SOLVED — 0 HARD CONFLICTS' : `${result.finalHardConflicts} REMAINING`}
              </span>
            )}
          </div>
          <div className="panel-body">
            {!result ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
                <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                  Live constraint graph for the current timetable ({liveSummary.hardCount} hard
                  conflicts across {liveSummary.conflictedSessionIds.size} sessions). Click{' '}
                  <strong>Run AI Conflict Resolver</strong> to compute a clash-free schedule.
                </p>
                <ConflictGraphSvg sessions={sessions} conflicts={liveSummary.conflicts} />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  <div className="kpi-card">
                    <span className="kpi-label">Hard Clashes</span>
                    <span className="kpi-value">
                      {result.initialHardConflicts} → {result.finalHardConflicts}
                    </span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Relocations</span>
                    <span className="kpi-value">{result.moves.length}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">States Evaluated</span>
                    <span className="kpi-value">{result.nodesExplored}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Runtime</span>
                    <span className="kpi-value">{result.elapsedMs} ms</span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: 14,
                  }}
                >
                  <div style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 10 }}>
                    <div className="kpi-label" style={{ marginBottom: 6 }}>
                      Conflict Energy Convergence
                    </div>
                    <EnergyChartSvg history={result.energyHistory} />
                  </div>
                  <div style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 10 }}>
                    <div className="kpi-label" style={{ marginBottom: 6 }}>
                      Post-Solve Constraint Graph
                    </div>
                    <ConflictGraphSvg
                      sessions={result.updatedSessions}
                      conflicts={result.remainingConflicts}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Before / After Diff Table */}
        {result && (
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">
                Proposed Schedule Relocations
                <span className="tag mono">{result.moves.length} moves</span>
              </h2>
              {applied && <span className="tag ok">Applied to Master Grid</span>}
            </div>
            {result.moves.length === 0 ? (
              <div className="panel-body" style={{ color: 'var(--ink-muted)' }}>
                No moves required — the timetable already satisfies all hard constraints.
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Course & Section</th>
                      <th>Instructor</th>
                      <th>Original Placement</th>
                      <th>AI Resolved Placement</th>
                      <th>Rationale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.moves.map((m) => (
                      <tr key={m.sessionId}>
                        <td>
                          <strong>{m.courseTitle}</strong>
                          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                            {m.sectionLabel}
                          </div>
                        </td>
                        <td>{m.instructor}</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>
                          {m.fromDay} {formatSlotRange(m.fromStartSlot, m.durationSlots)}
                          <div style={{ fontSize: 11 }}>{m.fromRoom}</div>
                        </td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>
                          {m.toDay} {formatSlotRange(m.toStartSlot, m.durationSlots)}
                          <div style={{ fontSize: 11 }}>{m.toRoom}</div>
                        </td>
                        <td style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{m.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Solver Trace */}
        {result && result.trace.length > 0 && (
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">
                Inspectable Decision Trace
                <span className="tag mono">First {result.trace.length} steps</span>
              </h2>
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: 60 }}>Step</th>
                    <th style={{ width: 110 }}>Phase</th>
                    <th>Variable</th>
                    <th>Decision Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {result.trace.map((t) => (
                    <tr key={`${t.step}-${t.phase}-${t.variable}`}>
                      <td className="mono">#{t.step}</td>
                      <td>
                        <span
                          className={`tag ${
                            t.phase === 'backtrack'
                              ? 'warn'
                              : t.phase === 'assign' || t.phase === 'local-step'
                                ? 'ok'
                                : 'accent'
                          }`}
                        >
                          {t.phase}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500 }}>{t.variable}</td>
                      <td style={{ color: 'var(--ink-muted)' }}>{t.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
