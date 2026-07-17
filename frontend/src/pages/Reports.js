import React, { useState } from 'react';
import { Download, BarChart2, TrendingUp, Package, Truck } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';
import './Reports.css';

const monthlyData = [
  { month: 'Nov', revenue: 182000, cost: 134000, profit: 48000 },
  { month: 'Dec', revenue: 240000, cost: 172000, profit: 68000 },
  { month: 'Jan', revenue: 198000, cost: 148000, profit: 50000 },
  { month: 'Feb', revenue: 225000, cost: 163000, profit: 62000 },
  { month: 'Mar', revenue: 278000, cost: 196000, profit: 82000 },
  { month: 'Apr', revenue: 261000, cost: 184000, profit: 77000 },
];

const categoryData = [
  { name: 'Milk', value: 38, color: '#00d4ff' },
  { name: 'Paneer', value: 18, color: '#00ff88' },
  { name: 'Butter', value: 14, color: '#ffb800' },
  { name: 'Ghee', value: 12, color: '#a855f7' },
  { name: 'Yogurt', value: 10, color: '#ff4757' },
  { name: 'Others', value: 8, color: '#7a8daa' },
];

const wastageData = [
  { month: 'Nov', wastage: 4200, target: 3000 },
  { month: 'Dec', wastage: 3800, target: 3000 },
  { month: 'Jan', wastage: 5100, target: 3000 },
  { month: 'Feb', wastage: 3200, target: 3000 },
  { month: 'Mar', wastage: 2800, target: 3000 },
  { month: 'Apr', wastage: 2400, target: 3000 },
];

const reportTypes = [
  { icon: BarChart2, label: 'Financial Summary', desc: 'Revenue, cost & profit breakdown', color: 'cyan' },
  { icon: Package, label: 'Inventory Report', desc: 'Stock levels and movement', color: 'green' },
  { icon: TrendingUp, label: 'Demand Analysis', desc: 'Sales trends and forecasts', color: 'purple' },
  { icon: Truck, label: 'Supplier Report', desc: 'On-time delivery performance', color: 'yellow' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
        <p style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: ₹{p.value?.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Reports() {
  const [period, setPeriod] = useState('6M');

  return (
    <div className="reports-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Analytics and performance insights</p>
        </div>
        <div className="header-actions">
          <div className="period-tabs">
            {['1M','3M','6M','1Y'].map(p => (
              <button key={p} className={`period-btn ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>{p}</button>
            ))}
          </div>
          <button className="btn-primary"><Download size={14} /> Export</button>
        </div>
      </div>

      {/* Quick Report Cards */}
      <div className="report-cards-grid">
        {reportTypes.map(r => (
          <div key={r.label} className={`report-type-card report-type-card--${r.color}`}>
            <div className={`rt-icon rt-icon--${r.color}`}><r.icon size={20} /></div>
            <div className="rt-info">
              <div className="rt-label">{r.label}</div>
              <div className="rt-desc">{r.desc}</div>
            </div>
            <button className="rt-btn"><Download size={14} /></button>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="report-charts-grid">
        <div className="report-chart-card report-chart-wide">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue vs Cost vs Profit</h3>
              <p className="chart-sub">Monthly financial performance (₹)</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: '#7a8daa', fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="revenue" name="Revenue" fill="#00d4ff" radius={[4,4,0,0]} barSize={20} />
              <Bar dataKey="cost" name="Cost" fill="rgba(255,71,87,0.6)" radius={[4,4,0,0]} barSize={20} />
              <Bar dataKey="profit" name="Profit" fill="#00ff88" radius={[4,4,0,0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="report-chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Sales by Category</h3>
              <p className="chart-sub">Revenue distribution</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={75} dataKey="value" paddingAngle={2}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} contentStyle={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="cat-legend">
            {categoryData.map(d => (
              <div key={d.name} className="cat-leg-item">
                <span className="cat-leg-dot" style={{ background: d.color }}></span>
                <span className="cat-leg-name">{d.name}</span>
                <span className="cat-leg-val">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="report-chart-card report-chart-wide">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Wastage Trend</h3>
              <p className="chart-sub">Monthly product loss (₹ value) vs target</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={wastageData}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
              <Tooltip contentStyle={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10 }} formatter={v => `₹${v.toLocaleString()}`} />
              <Legend wrapperStyle={{ color: '#7a8daa', fontSize: 12, paddingTop: 12 }} />
              <Line type="monotone" dataKey="wastage" stroke="#ff4757" strokeWidth={2.5} dot={{ r: 4, fill: '#ff4757' }} name="Actual Wastage" />
              <Line type="monotone" dataKey="target" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray="6 3" dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
