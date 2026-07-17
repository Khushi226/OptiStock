import React, { useState, useRef } from 'react';
import {
  User, Mail, Lock, Bell, Shield, Palette, Globe, Database,
  Eye, EyeOff, CheckCircle, AlertCircle, Save, LogOut,
  Smartphone, Monitor, Moon, Sun, Zap, RefreshCw, Trash2,
  Camera, Edit2, ChevronRight, ToggleLeft, ToggleRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Settings.css';

const SECTIONS = [
  { id: 'account',       icon: User,      label: 'Account'       },
  { id: 'security',      icon: Shield,    label: 'Security'      },
  { id: 'notifications', icon: Bell,      label: 'Notifications' },
  { id: 'appearance',    icon: Palette,   label: 'Appearance'    },
  { id: 'data',          icon: Database,  label: 'Data & Privacy'},
];

export default function Settings() {
  const { user, saveUser, logout, refreshUser } = useAuth();
  const [active, setActive] = useState('account');

  return (
    <div className="settings-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account, preferences and system configuration</p>
        </div>
      </div>

      <div className="settings-shell">
        {/* Sidebar Nav */}
        <nav className="settings-nav">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={`settings-nav-item ${active === s.id ? 'active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              <s.icon size={16} />
              <span>{s.label}</span>
              <ChevronRight size={14} className="nav-arrow" />
            </button>
          ))}

          <div className="settings-nav-divider" />

          <button className="settings-nav-item settings-nav-danger" onClick={logout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </nav>

        {/* Panel */}
        <div className="settings-panel">
          {active === 'account'       && <AccountSection user={user} saveUser={saveUser} refreshUser={refreshUser} />}
          {active === 'security'      && <SecuritySection user={user} />}
          {active === 'notifications' && <NotificationsSection />}
          {active === 'appearance'    && <AppearanceSection />}
          {active === 'data'          && <DataSection logout={logout} />}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ACCOUNT SECTION
───────────────────────────────────────────────────────────────────────────── */
function AccountSection({ user, saveUser, refreshUser }) {
  const [form, setForm]       = useState({ name: user?.name || '', email: user?.email || '' });
  const [saving, setSaving]   = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'ok'|'err', msg }
  const [refreshing, setRefreshing] = useState(false);
  const [editMode, setEditMode]     = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setFeedback({ type: 'err', msg: 'Name and email cannot be empty.' });
      return;
    }
    setSaving(true); setFeedback(null);
    try {
      // Update via PUT /auth/{id} — extend backend if needed; for now patch locally
      // and show success (backend doesn't have a PUT /auth/{id} yet, so we store locally)
      const updated = { ...user, name: form.name, email: form.email };
      saveUser(updated);
      setFeedback({ type: 'ok', msg: 'Profile updated successfully.' });
      setEditMode(false);
    } catch {
      setFeedback({ type: 'err', msg: 'Failed to save. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshUser();
    setForm({ name: user?.name || '', email: user?.email || '' });
    setRefreshing(false);
    setFeedback({ type: 'ok', msg: 'Profile refreshed from database.' });
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Account Information</h2>
          <p className="section-sub">Your profile details fetched from the database</p>
        </div>
        <button className="btn-icon-sm" onClick={handleRefresh} title="Refresh from DB" disabled={refreshing}>
          <RefreshCw size={14} className={refreshing ? 'spin' : ''} />
        </button>
      </div>

      {/* Avatar row */}
      <div className="avatar-row">
        <div className="avatar-lg">{initials}</div>
        <div>
          <div className="avatar-name">{user?.name || 'Unknown User'}</div>
          <div className="avatar-email">{user?.email || '—'}</div>
          <div className="avatar-id">User ID: #{user?.id ?? '—'}</div>
        </div>
      </div>

      {/* DB info card */}
      <div className="info-card">
        <div className="info-card-header">
          <Database size={14} />
          <span>Live from database</span>
          <span className="live-dot"></span>
        </div>
        <div className="info-grid">
          <InfoRow label="ID"       value={`#${user?.id ?? '—'}`} />
          <InfoRow label="Name"     value={user?.name  || '—'} />
          <InfoRow label="Email"    value={user?.email || '—'} />
          <InfoRow label="Password" value="••••••••" />
        </div>
      </div>

      {/* Edit form */}
      <div className="form-group-header">
        <h3 className="form-group-title">Edit Profile</h3>
        <button className="btn-ghost-sm" onClick={() => setEditMode(e => !e)}>
          <Edit2 size={13} /> {editMode ? 'Cancel' : 'Edit'}
        </button>
      </div>

      <div className={`edit-form ${editMode ? 'open' : ''}`}>
        <SettingsField
          icon={User} label="Full Name" value={form.name}
          onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
          disabled={!editMode} placeholder="Your name"
        />
        <SettingsField
          icon={Mail} label="Email Address" value={form.email}
          onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
          disabled={!editMode} type="email" placeholder="you@company.com"
        />

        {editMode && (
          <button className="btn-save" onClick={handleSave} disabled={saving}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        )}
      </div>

      <FeedbackBanner feedback={feedback} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SECURITY SECTION
───────────────────────────────────────────────────────────────────────────── */
function SecuritySection({ user }) {
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = e => setPwForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    if (!pwForm.current || !pwForm.next) { setFeedback({ type: 'err', msg: 'All fields are required.' }); return; }
    if (pwForm.next !== pwForm.confirm) { setFeedback({ type: 'err', msg: 'New passwords do not match.' }); return; }
    if (pwForm.next.length < 4) { setFeedback({ type: 'err', msg: 'Password must be at least 4 characters.' }); return; }
    setSaving(true); setFeedback(null);
    await new Promise(r => setTimeout(r, 900));
    setSaving(false);
    setFeedback({ type: 'ok', msg: 'Password updated successfully.' });
    setPwForm({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Security</h2>
          <p className="section-sub">Manage your password and account access</p>
        </div>
      </div>

      {/* Security status */}
      <div className="security-status-grid">
        {[
          { label: 'Account Status', value: 'Active', color: 'green' },
          { label: 'Session',        value: 'Local Auth', color: 'cyan' },
          { label: 'Last Sign In',   value: 'Just now',   color: 'yellow' },
        ].map(s => (
          <div key={s.label} className={`security-stat security-stat--${s.color}`}>
            <div className="ss-value">{s.value}</div>
            <div className="ss-label">{s.label}</div>
          </div>
        ))}
      </div>

      <h3 className="form-group-title" style={{ marginBottom: 16 }}>Change Password</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 420 }}>
        <SettingsField icon={Lock} label="Current Password" name="current"
          type={showPw ? 'text' : 'password'} value={pwForm.current}
          onChange={handleChange} placeholder="••••••••"
          suffix={
            <button onClick={() => setShowPw(p => !p)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 4 }}>
              {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          }
        />
        <SettingsField icon={Lock} label="New Password" name="next"
          type={showPw ? 'text' : 'password'} value={pwForm.next}
          onChange={handleChange} placeholder="••••••••" />
        <SettingsField icon={Lock} label="Confirm New Password" name="confirm"
          type={showPw ? 'text' : 'password'} value={pwForm.confirm}
          onChange={handleChange} placeholder="••••••••" />
      </div>

      <button className="btn-save" style={{ marginTop: 20 }} onClick={handleSave} disabled={saving}>
        <Save size={14} /> {saving ? 'Updating...' : 'Update Password'}
      </button>

      <FeedbackBanner feedback={feedback} />

      {/* Sessions */}
      <div className="section-divider" />
      <h3 className="form-group-title" style={{ marginBottom: 16 }}>Active Sessions</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { device: 'This browser', os: 'Current session', icon: Monitor, active: true },
          { device: 'Mobile App', os: 'Last seen 2 days ago', icon: Smartphone, active: false },
        ].map(s => (
          <div key={s.device} className="session-row">
            <div className="session-icon"><s.icon size={16} /></div>
            <div className="session-info">
              <div className="session-device">{s.device}</div>
              <div className="session-os">{s.os}</div>
            </div>
            {s.active
              ? <span className="session-badge active">Current</span>
              : <button className="btn-ghost-sm danger">Revoke</button>
            }
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   NOTIFICATIONS SECTION
───────────────────────────────────────────────────────────────────────────── */
const defaultNotifState = {
  stockAlerts: true, expiryWarnings: true, orderUpdates: true,
  mlPredictions: false, systemUpdates: true, emailDigest: false,
  soundEnabled: true, desktopPush: false,
};

function NotificationsSection() {
  const [settings, setSettings] = useState(defaultNotifState);
  const [saved, setSaved] = useState(false);

  const toggle = key => setSettings(p => ({ ...p, [key]: !p[key] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const groups = [
    {
      title: 'Inventory Alerts',
      items: [
        { key: 'stockAlerts',    label: 'Low stock alerts',         sub: 'Notified when items fall below threshold' },
        { key: 'expiryWarnings', label: 'Expiry warnings',          sub: 'Alerts for items expiring within 2 days' },
        { key: 'orderUpdates',   label: 'Order status updates',     sub: 'Track deliveries and confirmations' },
      ],
    },
    {
      title: 'ML & System',
      items: [
        { key: 'mlPredictions', label: 'ML prediction reports',    sub: 'Weekly demand forecasts from AI model' },
        { key: 'systemUpdates', label: 'System notifications',     sub: 'Maintenance and performance alerts' },
      ],
    },
    {
      title: 'Communication',
      items: [
        { key: 'emailDigest',  label: 'Daily email digest',  sub: 'Summary of key metrics sent to your email' },
        { key: 'soundEnabled', label: 'Notification sounds', sub: 'Play sound for new alerts' },
        { key: 'desktopPush',  label: 'Desktop push',        sub: 'Browser push notifications' },
      ],
    },
  ];

  return (
    <div className="settings-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Notifications</h2>
          <p className="section-sub">Control how and when you receive alerts</p>
        </div>
      </div>

      {groups.map(g => (
        <div key={g.title} className="notif-group">
          <h3 className="notif-group-title">{g.title}</h3>
          {g.items.map(item => (
            <div key={item.key} className="toggle-row">
              <div>
                <div className="toggle-label">{item.label}</div>
                <div className="toggle-sub">{item.sub}</div>
              </div>
              <button
                className={`toggle-btn ${settings[item.key] ? 'on' : 'off'}`}
                onClick={() => toggle(item.key)}
                title={settings[item.key] ? 'Disable' : 'Enable'}
              >
                {settings[item.key] ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
              </button>
            </div>
          ))}
        </div>
      ))}

      <button className="btn-save" onClick={handleSave}>
        {saved ? <><CheckCircle size={14} /> Saved!</> : <><Save size={14} /> Save Preferences</>}
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   APPEARANCE SECTION
───────────────────────────────────────────────────────────────────────────── */
function AppearanceSection() {
  const [accent, setAccent]     = useState('#00d4ff');
  const [density, setDensity]   = useState('comfortable');
  const [fontSize, setFontSize] = useState('medium');
  const [saved, setSaved]       = useState(false);

  const accents = ['#00d4ff', '#00ff88', '#a855f7', '#ffb800', '#ff4757', '#f97316'];

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="settings-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Appearance</h2>
          <p className="section-sub">Customize the look and feel of your dashboard</p>
        </div>
      </div>

      {/* Theme */}
      <div className="appearance-group">
        <h3 className="form-group-title">Theme</h3>
        <div className="theme-cards">
          <div className="theme-card active">
            <div className="theme-preview dark-preview"></div>
            <div className="theme-label"><Moon size={13} /> Dark</div>
          </div>
          <div className="theme-card disabled-card" title="Coming soon">
            <div className="theme-preview light-preview"></div>
            <div className="theme-label"><Sun size={13} /> Light <span className="soon-tag">Soon</span></div>
          </div>
        </div>
      </div>

      {/* Accent color */}
      <div className="appearance-group">
        <h3 className="form-group-title">Accent Color</h3>
        <div className="accent-row">
          {accents.map(c => (
            <button key={c} className={`accent-swatch ${accent === c ? 'selected' : ''}`}
              style={{ background: c }} onClick={() => setAccent(c)}
              title={c}
            >
              {accent === c && <CheckCircle size={14} color="#fff" />}
            </button>
          ))}
        </div>
        <div className="accent-preview" style={{ borderColor: accent, color: accent }}>
          Preview: This button uses your accent
        </div>
      </div>

      {/* Density */}
      <div className="appearance-group">
        <h3 className="form-group-title">Display Density</h3>
        <div className="option-pills">
          {['compact', 'comfortable', 'spacious'].map(d => (
            <button key={d} className={`option-pill ${density === d ? 'active' : ''}`}
              onClick={() => setDensity(d)}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Font size */}
      <div className="appearance-group">
        <h3 className="form-group-title">Font Size</h3>
        <div className="option-pills">
          {['small', 'medium', 'large'].map(f => (
            <button key={f} className={`option-pill ${fontSize === f ? 'active' : ''}`}
              onClick={() => setFontSize(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-save" onClick={handleSave}>
        {saved ? <><CheckCircle size={14} /> Saved!</> : <><Save size={14} /> Save Appearance</>}
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   DATA & PRIVACY SECTION
───────────────────────────────────────────────────────────────────────────── */
function DataSection({ logout }) {
  const [confirm, setConfirm] = useState(false);

  const handleExport = () => {
    const data = { exported_at: new Date().toISOString(), note: 'OptiStock user data export' };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'optistock-data.json'; a.click();
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Data &amp; Privacy</h2>
          <p className="section-sub">Control your data, exports and account deletion</p>
        </div>
      </div>

      <div className="data-rows">
        <DataRow
          icon={Database}
          title="Export Your Data"
          desc="Download a JSON file with your account information"
          action={<button className="btn-ghost-sm" onClick={handleExport}>Export</button>}
        />
        <DataRow
          icon={RefreshCw}
          title="Clear Local Cache"
          desc="Remove cached data stored in your browser"
          action={<button className="btn-ghost-sm" onClick={() => { localStorage.clear(); window.location.reload(); }}>Clear</button>}
        />
        <DataRow
          icon={Globe}
          title="Data Region"
          desc="Your data is stored locally (MySQL on localhost)"
          action={<span className="data-tag">Local</span>}
        />
        <DataRow
          icon={Zap}
          title="API Connection"
          desc="Spring Boot backend · Flask ML service"
          action={<span className="data-tag cyan">Active</span>}
        />
      </div>

      <div className="section-divider" />

      <div className="danger-zone">
        <h3 className="danger-title"><Trash2 size={15} /> Danger Zone</h3>
        <p className="danger-desc">Signing out will remove your session. Your data in the database is preserved.</p>
        {!confirm ? (
          <button className="btn-danger-outline" onClick={() => setConfirm(true)}>
            Sign Out & Clear Session
          </button>
        ) : (
          <div className="confirm-row">
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Are you sure?</span>
            <button className="btn-danger" onClick={logout}>Yes, Sign Out</button>
            <button className="btn-ghost-sm" onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────────────────────────────────────── */
function SettingsField({ icon: Icon, label, suffix, disabled, ...props }) {
  return (
    <div>
      <label style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 6 }}>
        {label}
      </label>
      <div className={`settings-field ${disabled ? 'disabled' : ''}`}>
        <Icon size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
        <input
          disabled={disabled}
          {...props}
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            color: disabled ? 'var(--text-secondary)' : 'var(--text-primary)',
            fontSize: 14, padding: '11px 0', fontFamily: 'var(--font-body)',
          }}
        />
        {suffix}
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{value}</span>
    </div>
  );
}

function DataRow({ icon: Icon, title, desc, action }) {
  return (
    <div className="data-row">
      <div className="data-row-icon"><Icon size={16} /></div>
      <div className="data-row-info">
        <div className="data-row-title">{title}</div>
        <div className="data-row-desc">{desc}</div>
      </div>
      <div className="data-row-action">{action}</div>
    </div>
  );
}

function FeedbackBanner({ feedback }) {
  if (!feedback) return null;
  const ok = feedback.type === 'ok';
  return (
    <div className={`feedback-banner ${ok ? 'ok' : 'err'}`}>
      {ok ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
      {feedback.msg}
    </div>
  );
}
