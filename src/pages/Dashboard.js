import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWebSocket } from '../hooks/useWebSocket';
import MetricsBar from '../components/MetricsBar';
import ThreatTable from '../components/ThreatTable';
import ThreatChart from '../components/ThreatChart';
import BlockedIPsPanel from '../components/BlockedIPsPanel';
import AlertsPanel from '../components/AlertsPanel';
import TopAttackers from '../components/TopAttackers';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function Dashboard() {
  const navigate = useNavigate();
  const auth = useMemo(() => {
    try { return JSON.parse(sessionStorage.getItem('auth') || '{}'); } catch { return {}; }
  }, []);
  const user = auth;
  const onLogout = () => { sessionStorage.removeItem('auth'); navigate('/admin-login'); };
  const [activeView, setActiveView] = useState('dashboard');
  const [stats, setStats] = useState({ total_attempts: 0, failed_attempts: 0, active_threats: 0, blocked_ips: 0 });
  const [threatEvents, setThreatEvents] = useState([]);   // from WebSocket
  const [chartData, setChartData] = useState([]);          // for attempts/score chart
  const [alerts, setAlerts] = useState([]);
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [topAttackers, setTopAttackers] = useState([]);
  const [hasData, setHasData] = useState(false);
  const alertIdRef = useRef(0);

  const fetchInitialData = useCallback(async () => {
    try {
      const [statsRes, logsRes, blockedRes, attackersRes] = await Promise.all([
        fetch(`${API}/api/dashboard/stats`),
        fetch(`${API}/api/dashboard/threat-logs?limit=50`),
        fetch(`${API}/api/blocked-ips`),
        fetch(`${API}/api/dashboard/top-attackers`),
      ]);

      const statsData = await statsRes.json();
      const logsData = await logsRes.json();
      const blockedData = await blockedRes.json();
      const attackersData = await attackersRes.json();

      setStats(statsData);
      setBlockedIPs(blockedData.blocked_ips || []);
      setTopAttackers(attackersData.attackers || []);

      const logs = logsData.logs || [];
      if (logs.length > 0) {
        setHasData(true);
        // Build threat events from logs (for table display)
        const events = logs.map((l, i) => ({
          id: `init-${i}`,
          ip: l.ip,
          attempts: l.attempts_count,
          threat_score: l.threat_score,
          status: l.status,
          reason: l.reason,
          timestamp: l.timestamp,
        }));
        setThreatEvents(events);

        // Build chart data from last 20 log entries (reverse for chronological)
        const chartPoints = [...logs].reverse().slice(-20).map((l, i) => ({
          time: new Date(l.timestamp).toLocaleTimeString(),
          score: l.threat_score,
          attempts: l.attempts_count,
        }));
        setChartData(chartPoints);
      }
    } catch (err) {
      console.error('Failed to fetch initial data', err);
    }
  }, []);

  useEffect(() => {
    fetchInitialData();
    // Refresh stats every 15s
    const interval = setInterval(fetchInitialData, 15000);
    return () => clearInterval(interval);
  }, [fetchInitialData]);

  const handleWsMessage = useCallback((data) => {
    if (data.type !== 'login_attempt') return;

    setHasData(true);

    const event = {
      id: `ws-${Date.now()}-${Math.random()}`,
      ip: data.ip,
      attempts: data.attempts,
      threat_score: data.threat_score,
      status: data.status,
      reason: data.reason,
      timestamp: data.timestamp,
      isNew: true,
    };

    // Update threat events table (upsert by IP - update existing row)
    setThreatEvents(prev => {
      const idx = prev.findIndex(e => e.ip === data.ip);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...event, isNew: true };
        return updated;
      }
      return [event, ...prev].slice(0, 100);
    });

    // Update chart
    setChartData(prev => {
      const point = {
        time: new Date(data.timestamp).toLocaleTimeString(),
        score: data.threat_score,
        attempts: data.attempts,
      };
      return [...prev, point].slice(-30);
    });

    // Update stats counters
    setStats(prev => ({
      ...prev,
      total_attempts: prev.total_attempts + 1,
      failed_attempts: data.status !== 'SAFE' ? prev.failed_attempts + 1 : prev.failed_attempts,
      active_threats: data.status === 'SUSPICIOUS' || data.status === 'MALICIOUS'
        ? prev.active_threats + 1
        : prev.active_threats,
    }));

    // Update top attackers
    setTopAttackers(prev => {
      const idx = prev.findIndex(a => a.ip === data.ip);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          max_threat_score: Math.max(updated[idx].max_threat_score, data.threat_score),
          entries: (updated[idx].entries || 0) + 1,
          status: data.status,
        };
        return updated.sort((a, b) => b.max_threat_score - a.max_threat_score);
      }
      return [{ ip: data.ip, max_threat_score: data.threat_score, entries: 1, status: data.status }, ...prev]
        .sort((a, b) => b.max_threat_score - a.max_threat_score)
        .slice(0, 10);
    });

    // Add alert for suspicious/malicious
    if (data.status === 'SUSPICIOUS' || data.status === 'MALICIOUS') {
      const alertId = ++alertIdRef.current;
      const alertMsg = {
        id: alertId,
        level: data.status,
        message: data.status === 'MALICIOUS'
          ? `🚨 BLOCKED: Brute-force attack from ${data.ip} — Score: ${data.threat_score}`
          : `⚠️ SUSPICIOUS activity from ${data.ip} — Score: ${data.threat_score}`,
        timestamp: data.timestamp,
        reason: data.reason,
      };
      setAlerts(prev => [alertMsg, ...prev].slice(0, 20));
    }

    // Update blocked IPs if blocked
    if (data.blocked) {
      setStats(prev => ({ ...prev, blocked_ips: prev.blocked_ips + 1 }));
      fetchBlockedIPs();
    }
  }, []);

  const fetchBlockedIPs = async () => {
    try {
      const res = await fetch(`${API}/api/blocked-ips`);
      const data = await res.json();
      setBlockedIPs(data.blocked_ips || []);
    } catch {}
  };

  const handleUnblock = async (ip) => {
    try {
      await fetch(`${API}/api/blocked-ips/${encodeURIComponent(ip)}`, { method: 'DELETE' });
      setBlockedIPs(prev => prev.filter(b => b.ip !== ip));
      setStats(prev => ({ ...prev, blocked_ips: Math.max(0, prev.blocked_ips - 1) }));
    } catch (err) {
      console.error('Failed to unblock', err);
    }
  };

  const { connected } = useWebSocket(handleWsMessage);

  return (
    <div className="dashboard-layout">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-left">
            <h1 className="dashboard-title">Security Operations Center</h1>
            <div className="live-indicator">
              <span className={`live-dot ${connected ? 'live-dot--connected' : 'live-dot--disconnected'}`} />
              <span className="live-text">{connected ? 'LIVE' : 'RECONNECTING...'}</span>
            </div>
          </div>
          <div className="dashboard-header-right">
            <span className="header-user">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="5" r="3" stroke="#8b949e" strokeWidth="1.2"/>
                <path d="M2 13c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="#8b949e" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              {user?.email || user?.name || 'Admin'}
            </span>
            {onLogout && (
              <button className="header-logout" onClick={onLogout}>Sign out</button>
            )}
          </div>
        </header>

        <div className="dashboard-content">
          {activeView === 'dashboard' && (
            <>
              <MetricsBar stats={stats} />
              {!hasData ? (
                <div className="no-data-state">
                  <div className="no-data-icon">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                      <circle cx="24" cy="24" r="22" stroke="#30363d" strokeWidth="1.5"/>
                      <path d="M24 14v14M24 34h.01" stroke="#484f58" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="no-data-title">No activity yet</h3>
                  <p className="no-data-desc">
                    Dashboard will populate when users attempt login.
                    <br />
                    Open the <strong>Login page</strong> and try signing in to see real-time data.
                  </p>
                </div>
              ) : (
                <>
                  <div className="dashboard-grid">
                    <div className="grid-charts">
                      <ThreatChart data={chartData} />
                    </div>
                    <div className="grid-alerts">
                      <AlertsPanel alerts={alerts} />
                    </div>
                  </div>
                  <ThreatTable events={threatEvents} />
                  <div className="dashboard-bottom-grid">
                    <TopAttackers attackers={topAttackers} />
                    <BlockedIPsPanel blocked={blockedIPs} onUnblock={handleUnblock} />
                  </div>
                </>
              )}
            </>
          )}

          {activeView === 'threat-logs' && (
            <div className="view-panel">
              <h2 className="view-title">Threat Logs</h2>
              <ThreatTable events={threatEvents} showAll />
            </div>
          )}

          {activeView === 'blocked-ips' && (
            <div className="view-panel">
              <h2 className="view-title">Blocked IPs</h2>
              <BlockedIPsPanel blocked={blockedIPs} onUnblock={handleUnblock} expanded />
            </div>
          )}

          {activeView === 'reports' && (
            <div className="view-panel">
              <h2 className="view-title">Reports</h2>
              <TopAttackers attackers={topAttackers} expanded />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
