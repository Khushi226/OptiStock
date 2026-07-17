import React from 'react';
import './StatCard.css';

export default function StatCard({ icon: Icon, label, value, sub, color = 'cyan', trend, trendLabel }) {
  const isPositive = trend > 0;
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__header">
        <div className={`stat-card__icon stat-card__icon--${color}`}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <div className={`stat-card__trend ${isPositive ? 'trend-up' : 'trend-down'}`}>
            {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
      {sub && <div className="stat-card__sub">{sub}</div>}
      {trendLabel && <div className="stat-card__trend-label">{trendLabel}</div>}
    </div>
  );
}
