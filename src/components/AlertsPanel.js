import React from 'react';
import './AlertsPanel.css';

export default function AlertsPanel({ alerts }) {
  return (
    <div className="card alerts-card">
      <div className="card-header">
        <span className="card-title">Alerts</span>
        {alerts.length > 0 && (
          <span className="alert-count">{alerts.length}</span>
        )}
      </div>
      <div className="alerts-list">
        {alerts.length === 0 ? (
          <div className="alerts-empty">No alerts yet</div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className={`alert-item alert-item--${alert.level.toLowerCase()} animate-in`}>
              <div className="alert-message">{alert.message}</div>
              {alert.reason && (
                <div className="alert-reason">{alert.reason}</div>
              )}
              <div className="alert-time">
                {alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : ''}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
