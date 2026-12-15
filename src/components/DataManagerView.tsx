import React, { useState } from 'react';
import { Download, Upload, Printer, AlertTriangle, RotateCcw, Plus } from 'lucide-react';
import { CourseSession } from '../types/timetable';
import {
  exportSessionsToCSV,
  exportSessionsToJSON,
  importSessionsFromText,
} from '../utils/io';

interface DataManagerViewProps {
  sessions: CourseSession[];
  onReplaceSessions: (next: CourseSession[]) => void;
  onInjectStressConflicts: () => void;
  onResetOriginal: () => void;
  onOpenNewSession: () => void;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const DataManagerView: React.FC<DataManagerViewProps> = ({
  sessions,
  onReplaceSessions,
  onInjectStressConflicts,
  onResetOriginal,
  onOpenNewSession,
}) => {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );

  const handleImport = () => {
    try {
      const parsed = importSessionsFromText(importText);
      onReplaceSessions(parsed);
      setStatusMsg({
        kind: 'ok',
        text: `Imported ${parsed.length} sessions into active timetable.`,
      });
    } catch (err) {
      setStatusMsg({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to parse timetable data.',
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      setImportText(text);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Export & Timetable Actions</h2>
        </div>
        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
            Download the current or resolved timetable in CSV or JSON format, add custom
            sessions, or inject 3 multi-resource conflicts to benchmark the CSP solver.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                triggerDownload(
                  'fall-2026-timetable.csv',
                  exportSessionsToCSV(sessions),
                  'text/csv;charset=utf-8'
                )
              }
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              type="button"
              className="btn"
              onClick={() =>
                triggerDownload(
                  'fall-2026-timetable.json',
                  exportSessionsToJSON(sessions),
                  'application/json'
                )
              }
            >
              <Download size={14} /> Export JSON
            </button>
            <button type="button" className="btn" onClick={() => window.print()}>
              <Printer size={14} /> Print View
            </button>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 12,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <button type="button" className="btn" onClick={onOpenNewSession}>
              <Plus size={14} /> Add Custom Session
            </button>
            <button type="button" className="btn btn-danger" onClick={onInjectStressConflicts}>
              <AlertTriangle size={14} /> Inject 3 Test Clashes
            </button>
            <button type="button" className="btn" onClick={onResetOriginal}>
              <RotateCcw size={14} /> Reset Fall 2026 v1.9
            </button>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Import CSV / JSON Dataset</h2>
        </div>
        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input type="file" accept=".csv,.json,.txt" onChange={handleFileUpload} />
          <textarea
            className="textarea mono"
            rows={7}
            placeholder="Paste exported CSV or JSON array of CourseSession objects here..."
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            style={{ fontSize: 11.5 }}
          />
          {statusMsg && (
            <div className={`tag ${statusMsg.kind === 'ok' ? 'ok' : 'danger'}`}>
              {statusMsg.text}
            </div>
          )}
          <div>
            <button
              type="button"
              className="btn btn-accent"
              onClick={handleImport}
              disabled={!importText.trim()}
            >
              <Upload size={14} /> Parse & Load Timetable
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
