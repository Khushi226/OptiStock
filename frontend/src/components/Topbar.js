import React, { useState } from 'react';
import { Search, Bell, Settings, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Topbar.css';

export default function Topbar() {
  const [search, setSearch] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-date">{dateStr}</div>
      </div>
      <div className="topbar-center">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search products, batches, suppliers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          <kbd className="search-kbd">⌘K</kbd>
        </div>
      </div>
      <div className="topbar-right">
        <button className="topbar-btn" title="Refresh data">
          <RefreshCw size={18} />
        </button>
        <button className="topbar-btn notification-btn" title="Notifications">
          <Bell size={18} />
          <span className="notif-dot"></span>
        </button>
        <button className="topbar-btn" title="Settings" onClick={() => navigate('/settings')}>
          <Settings size={18} />
        </button>
        <div className="topbar-divider"></div>
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Live</span>
        </div>
        {user && (
          <button
            className="topbar-user"
            onClick={() => navigate('/settings')}
            title="Go to Settings"
          >
            <div className="topbar-avatar">
              {user.name ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : 'U'}
            </div>
          </button>
        )}
      </div>
    </header>
  );
}
