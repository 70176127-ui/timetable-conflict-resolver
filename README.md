# Chronos CSP — AI Timetable Conflict Resolver

Deterministic constraint-satisfaction and optimization workbench built for university timetabling, preloaded with the **Department of Intelligent Systems — Time Table Fall 2026 (Version 1.9)** dataset. Runs 100% client-side with no external API keys required.

## AI & Algorithmic Features

- **Conflict Detection Engine**: Detects room double-bookings, room-override note conflicts, faculty clashes, student section/cohort overlaps, and Friday Jummah Break (`13:00–14:00`) violations.
- **CSP Backtracking Solver**: Node Consistency + Minimum Remaining Values (MRV) + Forward Checking + Least Constraining Value (LCV) with a minimum-perturbation objective.
- **Min-Conflicts Local Search**: Iterative repair heuristic evaluating candidate `(day, slot, room)` tuples.
- **Simulated Annealing**: Geometric cooling schedule with live energy convergence plotting.
- **Student Cross-Section / Retake Builder**: Backtracking CSP across course-section bundles to produce ranked clash-free weekly schedules minimizing idle gaps and campus days.
- **Data Import / Export**: CSV and JSON import/export, manual session editor/pinning, and printable layout.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
