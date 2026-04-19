import React from 'react';
import './TopAttackers.css';

export default function TopAttackers({ attackers, expanded }) {
  const display = expanded ? attackers : attackers.slice(0, 5);

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Top Threat Sources</span>
      </div>
      {display.length === 0 ? (
        <div className="attackers-empty">No data yet</div>
      ) : (
        <div className="attackers-list">
          {display.map((a, i) => {
            const color = a.max_threat_score >= 71 ? '#dc2626' : a.max_threat_score >= 31 ? '#d97706' : '#16a34a';
            return (
              <div key={a.ip} className="attacker-row">
                <span className="attacker-rank">#{i + 1}</span>
                <span className="attacker-ip">{a.ip}</span>
                <div className="attacker-bar-wrap">
                  <div className="attacker-bar-bg">
                    <div
                      className="attacker-bar-fill"
                      style={{ width: `${a.max_threat_score}%`, background: color }}
                    />
                  </div>
                  <span className="attacker-score" style={{ color }}>{(a.max_threat_score || 0).toFixed(0)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
