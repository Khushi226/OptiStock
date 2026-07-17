import React, { useState } from 'react';
import { Droplets, Eye, EyeOff, User, Mail, Lock, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { login, signup } from '../services/api';

export default function AuthPage() {
  const { saveUser } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError(''); setSuccess('');
    if (!form.email || !form.password) { setError('Email and password are required.'); return; }
    if (mode === 'signup') {
      if (!form.name) { setError('Name is required.'); return; }
      if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
      if (form.password.length < 4) { setError('Password must be at least 4 characters.'); return; }
    }

    setLoading(true);
    try {
      let userData;
      if (mode === 'login') {
        userData = await login({ email: form.email, password: form.password });
      } else {
        userData = await signup({ name: form.name, email: form.email, password: form.password });
        setSuccess('Account created! Logging you in...');
        await new Promise(r => setTimeout(r, 800));
      }
      saveUser(userData);
    } catch (err) {
      const msg = err.message || '';
      if (msg.includes('404') || msg.includes('User not found')) setError('No account found with that email.');
      else if (msg.includes('400') || msg.includes('Invalid password')) setError('Incorrect password. Please try again.');
      else if (msg.includes('already registered')) setError('This email is already registered. Try logging in.');
      else setError('Cannot reach the server. Make sure the backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'signup' : 'login');
    setError(''); setSuccess('');
    setForm({ name: '', email: '', password: '', confirm: '' });
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-primary)', fontFamily: 'var(--font-body)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background glow blobs */}
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: 600, height: 600,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: 500, height: 500,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        width: '100%', maxWidth: 440, margin: '0 16px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 24, padding: '40px 36px',
        boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
        animation: 'fadeIn 0.5s ease',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: 'linear-gradient(135deg, var(--accent-primary), #0088cc)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(0,212,255,0.35)',
          }}>
            <Droplets size={22} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>DairyIQ</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>OptiStock Platform</div>
          </div>
        </div>

        {/* Heading */}
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
          {mode === 'login' ? 'Welcome back' : 'Create account'}
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 28 }}>
          {mode === 'login' ? 'Sign in to your OptiStock dashboard' : 'Start managing your dairy inventory'}
        </p>

        {/* Mode toggle pills */}
        <div style={{
          display: 'flex', background: 'var(--bg-card)', borderRadius: 10,
          padding: 4, marginBottom: 24, gap: 4,
        }}>
          {['login', 'signup'].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(''); setSuccess(''); setForm({ name: '', email: '', password: '', confirm: '' }); }}
              style={{
                flex: 1, padding: '9px 0', borderRadius: 8, fontSize: 13, fontWeight: 600,
                border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                background: mode === m ? 'var(--accent-primary)' : 'transparent',
                color: mode === m ? '#0a0f1e' : 'var(--text-secondary)',
              }}>
              {m === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mode === 'signup' && (
            <Field icon={User} label="Full Name" name="name" type="text"
              value={form.name} onChange={handleChange} placeholder="Arjun Kumar" />
          )}
          <Field icon={Mail} label="Email" name="email" type="email"
            value={form.email} onChange={handleChange} placeholder="you@company.com" />
          <Field icon={Lock} label="Password" name="password"
            type={showPwd ? 'text' : 'password'} value={form.password}
            onChange={handleChange} placeholder="••••••••"
            suffix={
              <button onClick={() => setShowPwd(p => !p)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 4 }}>
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            }
          />
          {mode === 'signup' && (
            <Field icon={Lock} label="Confirm Password" name="confirm"
              type={showPwd ? 'text' : 'password'} value={form.confirm}
              onChange={handleChange} placeholder="••••••••" />
          )}
        </div>

        {/* Error / Success */}
        {error && (
          <div style={{
            marginTop: 16, padding: '10px 14px', borderRadius: 10,
            background: 'rgba(255,71,87,0.1)', border: '1px solid rgba(255,71,87,0.25)',
            display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#ff4757',
          }}>
            <AlertCircle size={14} /> {error}
          </div>
        )}
        {success && (
          <div style={{
            marginTop: 16, padding: '10px 14px', borderRadius: 10,
            background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.25)',
            display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#00ff88',
          }}>
            <CheckCircle size={14} /> {success}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          style={{
            width: '100%', marginTop: 22, padding: '14px 0',
            borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
            background: loading ? 'var(--bg-card)' : 'linear-gradient(135deg, var(--accent-primary), #0088cc)',
            color: loading ? 'var(--text-muted)' : '#0a0f1e',
            fontWeight: 700, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            transition: 'all 0.2s',
            boxShadow: loading ? 'none' : '0 4px 20px rgba(0,212,255,0.3)',
          }}
        >
          {loading ? 'Please wait...' : (
            <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={16} /></>
          )}
        </button>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-secondary)' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={switchMode} style={{
            background: 'none', border: 'none', color: 'var(--accent-primary)',
            fontWeight: 600, cursor: 'pointer', fontSize: 13,
          }}>
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, suffix, ...props }) {
  return (
    <div>
      <label style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: 6 }}>
        {label}
      </label>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 10, padding: '0 12px',
        transition: 'border-color 0.2s',
      }}
        onFocus={e => e.currentTarget.style.borderColor = 'var(--border-accent)'}
        onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        <Icon size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
        <input
          {...props}
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            color: 'var(--text-primary)', fontSize: 14, padding: '11px 0',
            fontFamily: 'var(--font-body)',
          }}
        />
        {suffix}
      </div>
    </div>
  );
}
