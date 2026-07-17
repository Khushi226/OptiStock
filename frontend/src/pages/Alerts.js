import React, { useState } from 'react';
import { AlertTriangle, Thermometer, Clock, Package, CheckCircle, X, Bell, BellOff } from 'lucide-react';
import './Alerts.css';

const alertsData = [
  { id: 1, type: 'critical', icon: Clock, title: 'Imminent Expiry', message: 'Paneer Fresh 200g (38 units) expires in less than 24 hours. Immediate markdown recommended.', time: '5 min ago', product: 'PNR-FRH-200', read: false },
  { id: 2, type: 'critical', icon: Package, title: 'Stock Depleted', message: 'Ghee Clarified 500ml has reached critically low stock (14 units). Auto-reorder triggered.', time: '18 min ago', product: 'GHE-CLR-500', read: false },
  { id: 3, type: 'warning', icon: Thermometer, title: 'Temperature Deviation', message: 'Cold storage Zone B temperature rose to 6.8°C (threshold: 5°C) for 12 minutes. Now normalized.', time: '42 min ago', product: 'Zone B', read: false },
  { id: 4, type: 'warning', icon: AlertTriangle, title: 'Low Stock Alert', message: 'Cheddar Slice 200g (22 units) is below reorder threshold of 80 units.', time: '1 hr ago', product: 'CHD-SLC-200', read: true },
  { id: 5, type: 'warning', icon: AlertTriangle, title: 'Low Stock Alert', message: 'Whipping Cream 250ml (45 units) is below reorder threshold of 120 units.', time: '1.5 hr ago', product: 'CRM-WHP-250', read: true },
  { id: 6, type: 'info', icon: Bell, title: 'ML Prediction Update', message: 'AI model predicts a 35% demand spike for Dahi Plain 400g this weekend. Consider stocking up.', time: '2 hr ago', product: 'YGT-PLN-400', read: true },
  { id: 7, type: 'info', icon: CheckCircle, title: 'Order Delivered', message: 'Order ORD-2604-001 from Amul Gujarat has been delivered successfully. 8 items received.', time: '3 hr ago', product: 'ORD-2604-001', read: true },
  { id: 8, type: 'success', icon: CheckCircle, title: 'Auto-Reorder Placed', message: 'System automatically placed reorder for Full Cream Milk 500ml (2400 units) with Amul Gujarat.', time: '4 hr ago', product: 'MLK-FCM-500', read: true },
];

const typeConfig = {
  critical: { label: 'Critical', color: 'red', badgeClass: 'badge-critical' },
  warning: { label: 'Warning', color: 'yellow', badgeClass: 'badge-warning' },
  info: { label: 'Info', color: 'cyan', badgeClass: 'badge-info' },
  success: { label: 'Success', color: 'green', badgeClass: 'badge-success' },
};

export default function Alerts() {
  const [alerts, setAlerts] = useState(alertsData);
  const [filter, setFilter] = useState('All');

  const unread = alerts.filter(a => !a.read).length;

  const markRead = (id) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  const dismiss = (id) => setAlerts(prev => prev.filter(a => a.id !== id));
  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, read: true })));

  const filtered = alerts.filter(a => filter === 'All' || a.type === filter.toLowerCase() || (filter === 'Unread' && !a.read));

  const counts = {
    All: alerts.length,
    Unread: alerts.filter(a => !a.read).length,
    Critical: alerts.filter(a => a.type === 'critical').length,
    Warning: alerts.filter(a => a.type === 'warning').length,
    Info: alerts.filter(a => a.type === 'info').length,
  };

  return (
    <div className="alerts-page fade-in">
      <div className="page-header">
        <div>
          <div className="page-title-row">
            <h1 className="page-title">Alerts</h1>
            {unread > 0 && <span className="unread-badge">{unread} unread</span>}
          </div>
          <p className="page-subtitle">System notifications and operational alerts</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={markAllRead}><CheckCircle size={14} /> Mark All Read</button>
          <button className="btn-secondary"><BellOff size={14} /> Mute Alerts</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="alert-summary">
        {[
          { label: 'Critical', count: counts.Critical, color: 'red' },
          { label: 'Warnings', count: counts.Warning, color: 'yellow' },
          { label: 'Info', count: counts.Info, color: 'cyan' },
          { label: 'Unread', count: counts.Unread, color: 'purple' },
        ].map(s => (
          <div key={s.label} className={`alert-sum-card alert-sum--${s.color}`}>
            <span className="sum-count">{s.count}</span>
            <span className="sum-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="alert-filter-tabs">
        {Object.entries(counts).map(([key, count]) => (
          <button
            key={key}
            className={`alert-tab ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {key} <span className="tab-count">{count}</span>
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="alerts-list">
        {filtered.length === 0 && (
          <div className="alerts-empty">
            <CheckCircle size={40} color="var(--accent-secondary)" />
            <p>No alerts in this category</p>
          </div>
        )}
        {filtered.map(alert => {
          const tc = typeConfig[alert.type];
          const Icon = alert.icon;
          return (
            <div key={alert.id} className={`alert-card alert-card--${tc.color} ${!alert.read ? 'unread' : ''}`}>
              <div className={`alert-icon alert-icon--${tc.color}`}>
                <Icon size={18} />
              </div>
              <div className="alert-body">
                <div className="alert-header-row">
                  <div className="alert-title-group">
                    <span className="alert-title">{alert.title}</span>
                    <span className={`alert-type-badge ${tc.badgeClass}`}>{tc.label}</span>
                    {!alert.read && <span className="unread-dot"></span>}
                  </div>
                  <span className="alert-time">{alert.time}</span>
                </div>
                <p className="alert-message">{alert.message}</p>
                <div className="alert-footer">
                  <span className="alert-product">{alert.product}</span>
                  <div className="alert-actions">
                    {!alert.read && (
                      <button className="alert-action-btn" onClick={() => markRead(alert.id)}>
                        <CheckCircle size={13} /> Mark Read
                      </button>
                    )}
                    <button className="alert-action-btn alert-action-dismiss" onClick={() => dismiss(alert.id)}>
                      <X size={13} /> Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
