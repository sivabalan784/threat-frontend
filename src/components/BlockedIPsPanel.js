import React from 'react';
import './BlockedIPsPanel.css';

export default function BlockedIPsPanel({ blocked, onUnblock, expanded }) {
  const display = expanded ? blocked : blocked.slice(0, 5);

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Blocked IPs</span>
        {blocked.length > 0 && (
          <span className="blocked-badge">{blocked.length} blocked</span>
        )}
      </div>
      {display.length === 0 ? (
        <div className="blocked-empty">No IPs are currently blocked</div>
      ) : (
        <div className="blocked-list">
          {display.map((b) => (
            <div key={b.ip} className={`blocked-row ${b.is_permanent ? 'blocked-row--permanent' : ''}`}>
              <div className="blocked-info">
                <div className="blocked-ip-row">
                  <span className="blocked-ip">{b.ip}</span>
                  <span className={`blocked-type ${b.is_permanent ? 'blocked-type--perm' : 'blocked-type--temp'}`}>
                    {b.is_permanent ? 'PERMANENT' : 'TEMPORARY'}
                  </span>
                </div>
                <div className="blocked-meta">
                  {b.reason && <span className="blocked-reason">{b.reason}</span>}
                  {b.blocked_until && !b.is_permanent && (
                    <span className="blocked-until">
                      Until {new Date(b.blocked_until).toLocaleTimeString()}
                    </span>
                  )}
                </div>
                {b.block_count > 1 && (
                  <div className="blocked-count">Blocked {b.block_count}× total</div>
                )}
              </div>
              <button
                className="unblock-btn"
                onClick={() => onUnblock(b.ip)}
                title="Unblock this IP"
              >
                Unblock
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
