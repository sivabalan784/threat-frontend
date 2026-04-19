import React from 'react';
import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './ThreatChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-time">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="chart-tooltip-row">
          <span style={{ color: p.color }}>{p.name}:</span>
          <span>{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function ThreatChart({ data }) {
  return (
    <div className="card chart-card">
      <div className="card-header">
        <span className="card-title">Threat Score Trend</span>
        <span className="chart-legend-note">Real-time data only</span>
      </div>
      {data.length === 0 ? (
        <div className="chart-empty">Chart will populate with login activity</div>
      ) : (
        <div className="chart-body">
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={data} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="time"
                tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Inter' }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                yAxisId="score"
                domain={[0, 100]}
                tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Inter' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="attempts"
                orientation="right"
                tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Inter' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar yAxisId="attempts" dataKey="attempts" name="Attempts" fill="rgba(37,99,235,0.25)" radius={[3,3,0,0]} />
              <Line
                yAxisId="score"
                type="monotone"
                dataKey="score"
                name="Threat Score"
                stroke="#dc2626"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#dc2626' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
