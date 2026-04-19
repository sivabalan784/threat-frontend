import React, { useEffect, useRef } from 'react';
import './ThreatTable.css';

function StatusBadge({ status }) {
  const map = {
    SAFE: { label: 'SAFE', cls: 'badge--safe' },
    SUSPICIOUS: { label: 'SUSPICIOUS', cls: 'badge--suspicious' },
    MALICIOUS: { label: 'MALICIOUS', cls: 'badge--malicious' },
  };
  const { label, cls } = map[status] || map.SAFE;
  return <span className={`badge ${cls}`}>{label}</span>;
}

function ScoreBar({ score }) {
  const color = score >= 71 ? '#dc2626' : score >= 31 ? '#d97706' : '#16a34a';
  return (
    <div className="score-cell">
      <span className="score-value" style={{ color }}>{score.toFixed(1)}</span>
      <div className="score-bar-bg">
        <div className="score-bar-fill" style={{ width: `${score}%`, background: color }} />
      </div>
    </div>
  );
}

export default function ThreatTable({ events, showAll }) {
  const tbodyRef = useRef(null);
  const displayEvents = showAll ? events : events.slice(0, 20);

  return (
    <div className="card threat-table-card">
      <div className="card-header">
        <span className="card-title">Live Threat Monitor</span>
        <span className="table-count">{events.length} events</span>
      </div>
      {events.length === 0 ? (
        <div className="table-empty">No login attempts recorded yet</div>
      ) : (
        <div className="table-wrapper">
          <table className="threat-table">
            <thead>
              <tr>
                <th>IP Address</th>
                <th>Attempts</th>
                <th>Threat Score</th>
                <th>Status</th>
                <th>Reason</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody ref={tbodyRef}>
              {displayEvents.map((event) => (
                <tr
                  key={event.id || event.ip}
                  className={`table-row ${event.isNew ? (event.status === 'MALICIOUS' ? 'flash-threat' : 'flash-new') : ''}`}
                >
                  <td className="ip-cell">
                    <span className="ip-text">{event.ip}</span>
                  </td>
                  <td className="mono">{event.attempts}</td>
                  <td><ScoreBar score={event.threat_score || 0} /></td>
                  <td><StatusBadge status={event.status} /></td>
                  <td className="reason-cell">{event.reason || '—'}</td>
                  <td className="time-cell mono">
                    {event.timestamp ? new Date(event.timestamp).toLocaleTimeString() : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
