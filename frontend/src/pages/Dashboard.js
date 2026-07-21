// import React, { useState, useEffect } from 'react';
// import {
//   Package, AlertTriangle, TrendingUp, Truck,
// } from 'lucide-react';
// import {
//   AreaChart, Area, BarChart, Bar, LineChart, Line,
//   XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
// } from 'recharts';
// import StatCard from '../components/StatCard';
// import { getDashboardStats, getDashboardForecast, getStockStatus } from '../services/api';
// import './Dashboard.css';

// const stockTrendData = [
//   { day: 'Mon', milk: 4200, paneer: 680, butter: 320, yogurt: 890 },
//   { day: 'Tue', milk: 3800, paneer: 720, butter: 280, yogurt: 950 },
//   { day: 'Wed', milk: 4600, paneer: 650, butter: 400, yogurt: 820 },
//   { day: 'Thu', milk: 4100, paneer: 800, butter: 360, yogurt: 1010 },
//   { day: 'Fri', milk: 5200, paneer: 740, butter: 310, yogurt: 880 },
//   { day: 'Sat', milk: 6100, paneer: 920, butter: 420, yogurt: 1150 },
//   { day: 'Sun', milk: 5500, paneer: 860, butter: 390, yogurt: 1080 },
// ];

// const expiryData = [
//   { name: '< 2 days', value: 8, color: '#ff4757' },
//   { name: '2–5 days', value: 22, color: '#ffb800' },
//   { name: '5–10 days', value: 41, color: '#00d4ff' },
//   { name: '> 10 days', value: 29, color: '#00ff88' },
// ];

// const salesData = [
//   { month: 'Nov', revenue: 182000 },
//   { month: 'Dec', revenue: 240000 },
//   { month: 'Jan', revenue: 198000 },
//   { month: 'Feb', revenue: 225000 },
//   { month: 'Mar', revenue: 278000 },
//   { month: 'Apr', revenue: 261000 },
// ];

// const recentActivity = [
//   { id: 1, action: 'Stock replenished', item: 'Full Cream Milk 500ml', qty: '+2400 units', time: '12 min ago', type: 'in' },
//   { id: 2, action: 'Expiry Alert', item: 'Paneer Fresh 200g', qty: '38 units', time: '34 min ago', type: 'warn' },
//   { id: 3, action: 'Order dispatched', item: 'Butter Salted 100g', qty: '-560 units', time: '1 hr ago', type: 'out' },
//   { id: 4, action: 'ML Prediction', item: 'Dahi 400g demand spike', qty: '+35% expected', time: '2 hr ago', type: 'ml' },
//   { id: 5, action: 'Stock replenished', item: 'Lassi Mango 200ml', qty: '+900 units', time: '3 hr ago', type: 'in' },
// ];

// const lowStockItems = [
//   { name: 'Paneer Fresh 200g', stock: 38, threshold: 100, unit: 'packs' },
//   { name: 'Ghee 500ml', stock: 14, threshold: 50, unit: 'jars' },
//   { name: 'Cheddar Slice 200g', stock: 22, threshold: 80, unit: 'packs' },
//   { name: 'Cream 250ml', stock: 45, threshold: 120, unit: 'cartons' },
// ];

// const CustomTooltip = ({ active, payload, label }) => {
//   if (active && payload && payload.length) {
//     return (
//       <div style={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
//         <p style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>{label}</p>
//         {payload.map((p, i) => (
//           <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
//             {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `₹${(p.value/1000).toFixed(1)}k` : p.value}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// export default function Dashboard() {
//   const [stats, setStats] = useState(null);
//   const [stockStatus, setStockStatus] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const [statsData, stockData] = await Promise.all([
//           getDashboardStats(),
//           getStockStatus(),
//         ]);
//         setStats(statsData);
//         setStockStatus(stockData);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, []);

//   // Derive live stat values (fall back to static while loading)
//   const totalProducts = stats ? stats.totalProducts : '—';
//   const predictedDemand = stats ? stats.predictedDemand : '—';
//   const lowStockAlerts = stats ? stats.lowStockAlerts : '—';

//   return (
//     <div className="dashboard fade-in">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Dashboard</h1>
//           <p className="page-subtitle">Real-time overview of your dairy operations</p>
//         </div>
//         <div className="header-actions">
//           {error && (
//             <span style={{ color: '#ffb800', fontSize: 12, marginRight: 12 }}>
//               ⚠ Backend offline — showing cached data
//             </span>
//           )}
//           <button className="btn-secondary">Export Report</button>
//           <button className="btn-primary">+ Add Stock</button>
//         </div>
//       </div>

//       {/* Stats Grid — live from backend */}
//       <div className="stats-grid">
//         <StatCard
//           icon={Package}
//           label="Total Products"
//           value={loading ? '...' : String(totalProducts)}
//           sub="Tracked in database"
//           color="cyan"
//           trend={4.2}
//           trendLabel="vs last month"
//         />
//         <StatCard
//           icon={AlertTriangle}
//           label="Low Stock Alerts"
//           value={loading ? '...' : String(lowStockAlerts)}
//           sub="Needs replenishment"
//           color="yellow"
//           trend={-8}
//           trendLabel="improved"
//         />
//         <StatCard
//           icon={TrendingUp}
//           label="Total Predicted Demand"
//           value={loading ? '...' : String(predictedDemand)}
//           sub="AI forecast (units)"
//           color="green"
//           trend={12.4}
//           trendLabel="vs March"
//         />
//         <StatCard
//           icon={Truck}
//           label="Active Orders"
//           value="34"
//           sub="8 dispatching today"
//           color="purple"
//           trend={6}
//           trendLabel="vs last week"
//         />
//       </div>

//       {/* Stock Status from backend */}
//       {stockStatus && (
//         <div className="charts-row" style={{ marginBottom: 0 }}>
//           <div className="chart-card" style={{ flex: 1 }}>
//             <div className="chart-header">
//               <div>
//                 <h3 className="chart-title">Live Stock Status</h3>
//                 <p className="chart-sub">Real-time from database</p>
//               </div>
//             </div>
//             <div style={{ display: 'flex', gap: 16, padding: '12px 0' }}>
//               {[
//                 { label: 'Understock', val: stockStatus.understock, color: '#ff4757' },
//                 { label: 'Optimal', val: stockStatus.optimal, color: '#00ff88' },
//                 { label: 'Overstock', val: stockStatus.overstock, color: '#00d4ff' },
//               ].map(s => (
//                 <div key={s.label} style={{
//                   flex: 1, textAlign: 'center', padding: '16px 8px',
//                   background: 'rgba(255,255,255,0.03)', borderRadius: 10,
//                   border: `1px solid ${s.color}22`
//                 }}>
//                   <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.val}</div>
//                   <div style={{ fontSize: 12, color: '#7a8daa', marginTop: 4 }}>{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Charts Row 1 */}
//       <div className="charts-row">
//         <div className="chart-card chart-card--wide">
//           <div className="chart-header">
//             <div>
//               <h3 className="chart-title">Weekly Stock Movement</h3>
//               <p className="chart-sub">Units tracked across top categories</p>
//             </div>
//             <div className="chart-legend">
//               {[['#00d4ff', 'Milk'], ['#00ff88', 'Paneer'], ['#ffb800', 'Butter'], ['#a855f7', 'Yogurt']].map(([c, l]) => (
//                 <span key={l} className="legend-item">
//                   <span className="legend-dot" style={{ background: c }}></span>{l}
//                 </span>
//               ))}
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={220}>
//             <AreaChart data={stockTrendData}>
//               <defs>
//                 {[['milk', '#00d4ff'], ['paneer', '#00ff88'], ['butter', '#ffb800'], ['yogurt', '#a855f7']].map(([k, c]) => (
//                   <linearGradient key={k} id={`grad-${k}`} x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="5%" stopColor={c} stopOpacity={0.18} />
//                     <stop offset="95%" stopColor={c} stopOpacity={0} />
//                   </linearGradient>
//                 ))}
//               </defs>
//               <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
//               <XAxis dataKey="day" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//               <Tooltip content={<CustomTooltip />} />
//               <Area type="monotone" dataKey="milk" stroke="#00d4ff" strokeWidth={2} fill="url(#grad-milk)" name="Milk" />
//               <Area type="monotone" dataKey="paneer" stroke="#00ff88" strokeWidth={2} fill="url(#grad-paneer)" name="Paneer" />
//               <Area type="monotone" dataKey="butter" stroke="#ffb800" strokeWidth={2} fill="url(#grad-butter)" name="Butter" />
//               <Area type="monotone" dataKey="yogurt" stroke="#a855f7" strokeWidth={2} fill="url(#grad-yogurt)" name="Yogurt" />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>

//         <div className="chart-card">
//           <div className="chart-header">
//             <div>
//               <h3 className="chart-title">Expiry Status</h3>
//               <p className="chart-sub">By days remaining</p>
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={160}>
//             <PieChart>
//               <Pie data={expiryData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
//                 {expiryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
//               </Pie>
//               <Tooltip formatter={(v) => `${v} SKUs`} contentStyle={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10 }} />
//             </PieChart>
//           </ResponsiveContainer>
//           <div className="expiry-legend">
//             {expiryData.map((d) => (
//               <div key={d.name} className="expiry-item">
//                 <span className="expiry-dot" style={{ background: d.color }}></span>
//                 <span className="expiry-name">{d.name}</span>
//                 <span className="expiry-count">{d.value}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Charts Row 2 */}
//       <div className="charts-row">
//         <div className="chart-card">
//           <div className="chart-header">
//             <div>
//               <h3 className="chart-title">Revenue Trend</h3>
//               <p className="chart-sub">Last 6 months</p>
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={180}>
//             <BarChart data={salesData} barSize={28}>
//               <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" vertical={false} />
//               <XAxis dataKey="month" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
//               <Tooltip content={<CustomTooltip />} />
//               <Bar dataKey="revenue" fill="#00d4ff" radius={[6, 6, 0, 0]} name="Revenue" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Low Stock */}
//         <div className="chart-card">
//           <div className="chart-header">
//             <div>
//               <h3 className="chart-title">Low Stock Alert</h3>
//               <p className="chart-sub">Items below threshold</p>
//             </div>
//             <span className="badge-danger">{lowStockItems.length} items</span>
//           </div>
//           <div className="low-stock-list">
//             {lowStockItems.map((item) => (
//               <div key={item.name} className="low-stock-item">
//                 <div className="low-stock-info">
//                   <span className="low-stock-name">{item.name}</span>
//                   <span className="low-stock-qty">{item.stock}/{item.threshold} {item.unit}</span>
//                 </div>
//                 <div className="low-stock-bar">
//                   <div
//                     className="low-stock-fill"
//                     style={{
//                       width: `${(item.stock / item.threshold) * 100}%`,
//                       background: item.stock < item.threshold * 0.3 ? '#ff4757' : '#ffb800'
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Activity Feed */}
//         <div className="chart-card">
//           <div className="chart-header">
//             <div>
//               <h3 className="chart-title">Recent Activity</h3>
//               <p className="chart-sub">Live operations log</p>
//             </div>
//           </div>
//           <div className="activity-feed">
//             {recentActivity.map((item) => (
//               <div key={item.id} className={`activity-item activity-item--${item.type}`}>
//                 <span className={`activity-dot activity-dot--${item.type}`}></span>
//                 <div className="activity-content">
//                   <span className="activity-action">{item.action}</span>
//                   <span className="activity-item-name">{item.item}</span>
//                   <div className="activity-meta">
//                     <span className="activity-qty">{item.qty}</span>
//                     <span className="activity-time">{item.time}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }











import React, { useState, useEffect } from 'react';
import { Package, AlertTriangle, TrendingUp, Truck } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import StatCard from '../components/StatCard';
import { getDashboardStats, getDashboardForecast, getStockStatus } from '../services/api';
import './Dashboard.css';

const stockTrendData = [
  { day: 'Mon', milk: 4200, paneer: 680, butter: 320, yogurt: 890 },
  { day: 'Tue', milk: 3800, paneer: 720, butter: 280, yogurt: 950 },
  { day: 'Wed', milk: 4600, paneer: 650, butter: 400, yogurt: 820 },
  { day: 'Thu', milk: 4100, paneer: 800, butter: 360, yogurt: 1010 },
  { day: 'Fri', milk: 5200, paneer: 740, butter: 310, yogurt: 880 },
  { day: 'Sat', milk: 6100, paneer: 920, butter: 420, yogurt: 1150 },
  { day: 'Sun', milk: 5500, paneer: 860, butter: 390, yogurt: 1080 },
];

const expiryData = [
  { name: '< 2 days', value: 8, color: '#ff4757' },
  { name: '2–5 days', value: 22, color: '#ffb800' },
  { name: '5–10 days', value: 41, color: '#00d4ff' },
  { name: '> 10 days', value: 29, color: '#00ff88' },
];

const salesData = [
  { month: 'Nov', revenue: 182000 },
  { month: 'Dec', revenue: 240000 },
  { month: 'Jan', revenue: 198000 },
  { month: 'Feb', revenue: 225000 },
  { month: 'Mar', revenue: 278000 },
  { month: 'Apr', revenue: 261000 },
];

const recentActivity = [
  { id: 1, action: 'Stock replenished', item: 'Full Cream Milk 500ml', qty: '+2400 units', time: '12 min ago', type: 'in' },
  { id: 2, action: 'Expiry Alert', item: 'Paneer Fresh 200g', qty: '38 units', time: '34 min ago', type: 'warn' },
  { id: 3, action: 'Order dispatched', item: 'Butter Salted 100g', qty: '-560 units', time: '1 hr ago', type: 'out' },
  { id: 4, action: 'ML Prediction', item: 'Dahi 400g demand spike', qty: '+35% expected', time: '2 hr ago', type: 'ml' },
  { id: 5, action: 'Stock replenished', item: 'Lassi Mango 200ml', qty: '+900 units', time: '3 hr ago', type: 'in' },
];

const lowStockItems = [
  { name: 'Paneer Fresh 200g', stock: 38, threshold: 100, unit: 'packs' },
  { name: 'Ghee 500ml', stock: 14, threshold: 50, unit: 'jars' },
  { name: 'Cheddar Slice 200g', stock: 22, threshold: 80, unit: 'packs' },
  { name: 'Cream 250ml', stock: 45, threshold: 120, unit: 'cartons' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
        <p style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `₹${(p.value/1000).toFixed(1)}k` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [stockStatus, setStockStatus] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsData, stockData, forecastData] = await Promise.all([
          getDashboardStats().catch(() => null),
          getStockStatus().catch(() => null),
          getDashboardForecast().catch(() => null),
        ]);
        if (statsData) setStats(statsData);
        if (stockData) setStockStatus(stockData);
        if (forecastData) setForecast(forecastData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalProducts = stats ? stats.totalProducts : '—';
  const predictedDemand = stats ? stats.predictedDemand : '—';
  const lowStockAlerts = stats ? stats.lowStockAlerts : '—';

  return (
    <div className="dashboard fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Real-time overview of your dairy operations</p>
        </div>
        <div className="header-actions">
          {error && (
            <span style={{ color: '#ffb800', fontSize: 12, marginRight: 12 }}>
              ⚠ Backend offline — showing cached data
            </span>
          )}
          <button className="btn-secondary">Export Report</button>
          <button className="btn-primary">+ Add Stock</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard
          icon={Package}
          label="Total Products"
          value={loading ? '...' : String(totalProducts)}
          sub="Tracked in database"
          color="cyan"
          trend={4.2}
          trendLabel="vs last month"
        />
        <StatCard
          icon={AlertTriangle}
          label="Low Stock Alerts"
          value={loading ? '...' : String(lowStockAlerts)}
          sub="Needs replenishment"
          color="yellow"
          trend={-8}
          trendLabel="improved"
        />
        <StatCard
          icon={TrendingUp}
          label="Total Predicted Demand"
          value={loading ? '...' : String(predictedDemand)}
          sub="AI forecast (units)"
          color="green"
          trend={12.4}
          trendLabel="vs last month"
        />
        <StatCard
          icon={Truck}
          label="Active Orders"
          value="34"
          sub="8 dispatching today"
          color="purple"
          trend={6}
          trendLabel="vs last week"
        />
      </div>

      {/* Stock Status */}
      {stockStatus && (
        <div className="charts-row" style={{ marginBottom: 0 }}>
          <div className="chart-card" style={{ flex: 1 }}>
            <div className="chart-header">
              <div>
                <h3 className="chart-title">Live Stock Status</h3>
                <p className="chart-sub">Real-time from database</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 16, padding: '12px 0' }}>
              {[
                { label: 'Understock', val: stockStatus.understock, color: '#ff4757' },
                { label: 'Optimal', val: stockStatus.optimal, color: '#00ff88' },
                { label: 'Overstock', val: stockStatus.overstock, color: '#00d4ff' },
              ].map(s => (
                <div key={s.label} style={{
                  flex: 1, textAlign: 'center', padding: '16px 8px',
                  background: 'rgba(255,255,255,0.03)', borderRadius: 10,
                  border: `1px solid ${s.color}22`
                }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: '#7a8daa', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Charts Row 1 */}
      <div className="charts-row">
        <div className="chart-card chart-card--wide">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Weekly Stock Movement</h3>
              <p className="chart-sub">Units tracked across top categories</p>
            </div>
            <div className="chart-legend">
              {[['#00d4ff', 'Milk'], ['#00ff88', 'Paneer'], ['#ffb800', 'Butter'], ['#a855f7', 'Yogurt']].map(([c, l]) => (
                <span key={l} className="legend-item">
                  <span className="legend-dot" style={{ background: c }}></span>{l}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={forecast?.chartData || stockTrendData}>
              <defs>
                {[['milk', '#00d4ff'], ['paneer', '#00ff88'], ['butter', '#ffb800'], ['yogurt', '#a855f7']].map(([k, c]) => (
                  <linearGradient key={k} id={`grad-${k}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c} stopOpacity={0.18} />
                    <stop offset="95%" stopColor={c} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="day" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="milk" stroke="#00d4ff" strokeWidth={2} fill="url(#grad-milk)" name="Milk" />
              <Area type="monotone" dataKey="paneer" stroke="#00ff88" strokeWidth={2} fill="url(#grad-paneer)" name="Paneer" />
              <Area type="monotone" dataKey="butter" stroke="#ffb800" strokeWidth={2} fill="url(#grad-butter)" name="Butter" />
              <Area type="monotone" dataKey="yogurt" stroke="#a855f7" strokeWidth={2} fill="url(#grad-yogurt)" name="Yogurt" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Expiry Status</h3>
              <p className="chart-sub">By days remaining</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={expiryData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {expiryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v} SKUs`} contentStyle={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="expiry-legend">
            {expiryData.map((d) => (
              <div key={d.name} className="expiry-item">
                <span className="expiry-dot" style={{ background: d.color }}></span>
                <span className="expiry-name">{d.name}</span>
                <span className="expiry-count">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Revenue Trend</h3>
              <p className="chart-sub">Last 6 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={salesData} barSize={28}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#00d4ff" radius={[6, 6, 0, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Low Stock */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Low Stock Alert</h3>
              <p className="chart-sub">Items below threshold</p>
            </div>
            <span className="badge-danger">{lowStockItems.length} items</span>
          </div>
          <div className="low-stock-list">
            {lowStockItems.map((item) => (
              <div key={item.name} className="low-stock-item">
                <div className="low-stock-info">
                  <span className="low-stock-name">{item.name}</span>
                  <span className="low-stock-qty">{item.stock}/{item.threshold} {item.unit}</span>
                </div>
                <div className="low-stock-bar">
                  <div
                    className="low-stock-fill"
                    style={{
                      width: `${(item.stock / item.threshold) * 100}%`,
                      background: item.stock < item.threshold * 0.3 ? '#ff4757' : '#ffb800'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Recent Activity</h3>
              <p className="chart-sub">Live operations log</p>
            </div>
          </div>
          <div className="activity-feed">
            {recentActivity.map((item) => (
              <div key={item.id} className={`activity-item activity-item--${item.type}`}>
                <span className={`activity-dot activity-dot--${item.type}`}></span>
                <div className="activity-content">
                  <span className="activity-action">{item.action}</span>
                  <span className="activity-item-name">{item.item}</span>
                  <div className="activity-meta">
                    <span className="activity-qty">{item.qty}</span>
                    <span className="activity-time">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
