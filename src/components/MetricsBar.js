import React from 'react';
import './MetricsBar.css';

export default function MetricsBar({ stats }) {
  const metrics = [
    {
      label: 'Total Attempts',
      value: stats.total_attempts,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7.5" stroke="#2563eb" strokeWidth="1.2"/>
          <path d="M9 5v4l2.5 2.5" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#2563eb',
      bg: '#eff6ff',
      borderColor: '#bfdbfe',
    },
    {
      label: 'Failed Attempts',
      value: stats.failed_attempts,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7.5" stroke="#f59e0b" strokeWidth="1.2"/>
          <path d="M9 5.5V9.5M9 12h.01" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#d97706',
      bg: '#fffbeb',
      borderColor: '#fde68a',
    },
    {
      label: 'Active Threats',
      value: stats.active_threats,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7.5" stroke="#dc2626" strokeWidth="1.2"/>
          <path d="M9 5.5V9.5M9 12h.01" stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#dc2626',
      bg: '#fef2f2',
      borderColor: '#fecaca',
    },
    {
      label: 'Blocked IPs',
      value: stats.blocked_ips,
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7.5" stroke="#7c3aed" strokeWidth="1.2"/>
          <path d="M3 3l12 12" stroke="#7c3aed" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      ),
      color: '#7c3aed',
      bg: '#f5f3ff',
      borderColor: '#ddd6fe',
    },
  ];

  return (
    <div className="metrics-bar">
      {metrics.map((m, i) => (
        <div className="metric-card" key={i}>
          <div className="metric-icon" style={{ background: m.bg, border: `1px solid ${m.borderColor}` }}>
            {m.icon}
          </div>
          <div className="metric-info">
            <div className="metric-value" style={{ color: m.color }}>{m.value.toLocaleString()}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
