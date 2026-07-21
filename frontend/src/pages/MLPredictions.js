// import React, { useState } from 'react';
// import { Brain, TrendingUp, TrendingDown, Zap, RefreshCw, AlertCircle, CheckCircle, Send } from 'lucide-react';
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
//   Tooltip, ResponsiveContainer, ReferenceLine, Legend
// } from 'recharts';
// import { submitInventory } from '../services/api';
// import './MLPredictions.css';

// const spoilageRisk = [
//   { product: 'Paneer Fresh 200g', risk: 92, qty: 38, action: 'Immediate markdown' },
//   { product: 'Whipping Cream 250ml', risk: 74, qty: 45, action: 'Promotional offer' },
//   { product: 'Dahi Plain 400g', risk: 48, qty: 280, action: 'Monitor closely' },
//   { product: 'Full Cream Milk 500ml', risk: 31, qty: 1200, action: 'No action needed' },
//   { product: 'Butter Salted 100g', risk: 12, qty: 720, action: 'No action needed' },
// ];

// const restockForecast = [
//   { product: 'Full Cream Milk 500ml', currentStock: 2840, predictedNeed: 5100, reorderPoint: 'Apr 17', confidence: 94 },
//   { product: 'Paneer Fresh 200g', currentStock: 38, predictedNeed: 400, reorderPoint: 'Today', confidence: 97 },
//   { product: 'Ghee Clarified 500ml', currentStock: 14, predictedNeed: 200, reorderPoint: 'Today', confidence: 99 },
//   { product: 'Dahi Plain 400g', currentStock: 1140, predictedNeed: 1800, reorderPoint: 'Apr 18', confidence: 88 },
// ];

// const modelMetrics = [
//   { label: 'Demand Forecast Accuracy', value: '94.2%', color: 'cyan' },
//   { label: 'Spoilage Detection Precision', value: '89.7%', color: 'green' },
//   { label: 'Restock Prediction F1', value: '91.5%', color: 'purple' },
//   { label: 'Avg. Prediction Latency', value: '142ms', color: 'yellow' },
// ];

// const CustomTooltip = ({ active, payload, label }) => {
//   if (active && payload && payload.length) {
//     return (
//       <div style={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
//         <p style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>{label}</p>
//         {payload.map((p, i) => p.value != null && (
//           <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
//             {p.name}: {p.value?.toLocaleString()}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// const defaultForm = {
//   product: '',
//   brand: '',
//   opening_stock: '',
//   units_sold: '',
//   selling_price_inr: '',
//   production_date: '',
// };

// export default function MLPredictions() {
//   const [selectedProduct, setSelectedProduct] = useState('Full Cream Milk 500ml');
//   const [isRefreshing, setIsRefreshing] = useState(false);

//   // Prediction form state
//   const [form, setForm] = useState(defaultForm);
//   const [submitting, setSubmitting] = useState(false);
//   const [predictionResult, setPredictionResult] = useState(null);
//   const [predictionError, setPredictionError] = useState(null);

//   // Build 7-day chart data from weekly predictions
//   const weeklyChartData = predictionResult?.weekly_predictions
//     ? predictionResult.weekly_predictions.map((val, idx) => {
//         const d = new Date();
//         d.setDate(d.getDate() + idx + 1);
//         return {
//           date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
//           predicted: val,
//         };
//       })
//     : [
//         { date: 'Apr 14', actual: 4200, predicted: 4100, lower: 3800, upper: 4400 },
//         { date: 'Apr 15', actual: 4600, predicted: 4500, lower: 4200, upper: 4800 },
//         { date: 'Apr 16', actual: null, predicted: 5100, lower: 4700, upper: 5500 },
//         { date: 'Apr 17', actual: null, predicted: 4800, lower: 4400, upper: 5200 },
//         { date: 'Apr 18', actual: null, predicted: 5600, lower: 5100, upper: 6100 },
//         { date: 'Apr 19', actual: null, predicted: 6200, lower: 5600, upper: 6800 },
//         { date: 'Apr 20', actual: null, predicted: 5900, lower: 5300, upper: 6500 },
//       ];

//   const handleRefresh = () => {
//     setIsRefreshing(true);
//     setTimeout(() => setIsRefreshing(false), 1800);
//   };

//   const handleChange = (e) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async () => {
//     setPredictionError(null);
//     setPredictionResult(null);

//     // Basic validation
//     if (!form.product || !form.brand || !form.opening_stock || !form.units_sold || !form.selling_price_inr || !form.production_date) {
//       setPredictionError('Please fill in all fields before submitting.');
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const payload = {
//         product: form.product,
//         brand: form.brand,
//         opening_stock: parseInt(form.opening_stock, 10),
//         units_sold: parseInt(form.units_sold, 10),
//         selling_price_inr: parseFloat(form.selling_price_inr),
//         production_date: form.production_date,
//       };
//       const result = await submitInventory(payload);
//       setPredictionResult(result);
//       setForm(defaultForm);
//     } catch (err) {
//       setPredictionError('Failed to get prediction: ' + err.message + '. Make sure the Flask ML service and Spring Boot backend are running.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="ml-page fade-in">
//       <div className="page-header">
//         <div>
//           <div className="page-title-row">
//             <h1 className="page-title">ML Predictions</h1>
//             <span className="ml-badge">
//               <Zap size={12} /> Flask AI Engine
//             </span>
//           </div>
//           <p className="page-subtitle">Demand forecasting, spoilage detection & restock intelligence</p>
//         </div>
//         <div className="header-actions">
//           <button className={`btn-secondary ${isRefreshing ? 'refreshing' : ''}`} onClick={handleRefresh}>
//             <RefreshCw size={14} className={isRefreshing ? 'spin' : ''} />
//             {isRefreshing ? 'Updating...' : 'Refresh Models'}
//           </button>
//         </div>
//       </div>

//       {/* Model Metrics */}
//       <div className="metrics-row">
//         {modelMetrics.map((m) => (
//           <div key={m.label} className={`metric-card metric-card--${m.color}`}>
//             <div className="metric-value">{m.value}</div>
//             <div className="metric-label">{m.label}</div>
//           </div>
//         ))}
//       </div>

//       {/* ─── LIVE PREDICTION FORM ─────────────────────────────────────────── */}
//       <div className="ml-card" style={{ marginBottom: 24 }}>
//         <div className="ml-card-header">
//           <div>
//             <h3 className="chart-title">Run Live ML Prediction</h3>
//             <p className="chart-sub">Submit inventory data → Spring Boot → Flask ML → Daily &amp; Weekly demand</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 16 }}>
//           {[
//             { name: 'product', label: 'Product Name', placeholder: 'e.g. Full Cream Milk', type: 'text' },
//             { name: 'brand', label: 'Brand', placeholder: 'e.g. Amul', type: 'text' },
//             { name: 'opening_stock', label: 'Opening Stock (units)', placeholder: 'e.g. 500', type: 'number' },
//             { name: 'units_sold', label: 'Units Sold', placeholder: 'e.g. 120', type: 'number' },
//             { name: 'selling_price_inr', label: 'Selling Price (₹)', placeholder: 'e.g. 32', type: 'number' },
//             { name: 'production_date', label: 'Production Date', placeholder: '', type: 'date' },
//           ].map(f => (
//             <div key={f.name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
//               <label style={{ fontSize: 12, color: '#7a8daa', fontWeight: 600 }}>{f.label}</label>
//               <input
//                 type={f.type}
//                 name={f.name}
//                 value={form[f.name]}
//                 onChange={handleChange}
//                 placeholder={f.placeholder}
//                 style={{
//                   background: 'rgba(255,255,255,0.05)',
//                   border: '1px solid rgba(255,255,255,0.1)',
//                   borderRadius: 8,
//                   padding: '10px 12px',
//                   color: '#e2e8f0',
//                   fontSize: 13,
//                   outline: 'none',
//                   colorScheme: 'dark',
//                 }}
//               />
//             </div>
//           ))}
//         </div>

//         <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
//           <button
//             onClick={handleSubmit}
//             disabled={submitting}
//             className="btn-primary"
//             style={{ display: 'flex', alignItems: 'center', gap: 8 }}
//           >
//             <Send size={14} />
//             {submitting ? 'Running Prediction...' : 'Get ML Prediction'}
//           </button>

//           {predictionError && (
//             <span style={{ color: '#ff4757', fontSize: 13 }}>⚠ {predictionError}</span>
//           )}
//         </div>

//         {/* Result Display */}
//         {predictionResult && (
//           <div style={{
//             marginTop: 20, padding: 20,
//             background: 'rgba(0,212,255,0.06)',
//             border: '1px solid rgba(0,212,255,0.2)',
//             borderRadius: 12,
//           }}>
//             <h4 style={{ color: '#00d4ff', marginBottom: 12, fontSize: 14, fontWeight: 700 }}>
//               ✅ Prediction Result
//             </h4>
//             <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
//               <div>
//                 <div style={{ color: '#7a8daa', fontSize: 12, marginBottom: 4 }}>Daily Demand</div>
//                 <div style={{ color: '#00ff88', fontSize: 28, fontWeight: 700 }}>
//                   {predictionResult.daily_prediction} <span style={{ fontSize: 14, color: '#7a8daa' }}>units</span>
//                 </div>
//               </div>
//               {predictionResult.weekly_predictions && (
//                 <div style={{ flex: 1, minWidth: 240 }}>
//                   <div style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>7-Day Forecast</div>
//                   <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
//                     {predictionResult.weekly_predictions.map((val, i) => (
//                       <div key={i} style={{
//                         background: 'rgba(168,85,247,0.15)',
//                         border: '1px solid rgba(168,85,247,0.3)',
//                         borderRadius: 8, padding: '6px 12px', textAlign: 'center'
//                       }}>
//                         <div style={{ color: '#7a8daa', fontSize: 10 }}>Day {i + 1}</div>
//                         <div style={{ color: '#a855f7', fontSize: 15, fontWeight: 700 }}>{val}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Demand Forecast Chart */}
//       <div className="ml-grid">
//         <div className="ml-card ml-card--wide">
//           <div className="ml-card-header">
//             <div>
//               <h3 className="chart-title">7-Day Demand Forecast</h3>
//               <p className="chart-sub">
//                 {predictionResult
//                   ? 'Live prediction — submitted product'
//                   : `Units predicted with confidence intervals · ${selectedProduct}`}
//               </p>
//             </div>
//             {!predictionResult && (
//               <select
//                 value={selectedProduct}
//                 onChange={e => setSelectedProduct(e.target.value)}
//                 className="filter-select"
//               >
//                 <option>Full Cream Milk 500ml</option>
//                 <option>Paneer Fresh 200g</option>
//                 <option>Dahi Plain 400g</option>
//                 <option>Butter Salted 100g</option>
//               </select>
//             )}
//           </div>
//           {!predictionResult && (
//             <div className="forecast-legend">
//               <span><span className="fl-dot" style={{ background: '#00d4ff' }}></span>Actual</span>
//               <span><span className="fl-dot" style={{ background: '#a855f7' }}></span>Predicted</span>
//               <span><span className="fl-dot fl-dot--dash" style={{ background: '#00ff88' }}></span>Confidence Band</span>
//               <span className="forecast-tag">Apr 15 →</span>
//             </div>
//           )}
//           <ResponsiveContainer width="100%" height={240}>
//             {predictionResult ? (
//               <BarChart data={weeklyChartData}>
//                 <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
//                 <XAxis dataKey="date" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <Bar dataKey="predicted" fill="#a855f7" radius={[6, 6, 0, 0]} name="Predicted Demand" />
//               </BarChart>
//             ) : (
//               <LineChart data={weeklyChartData}>
//                 <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
//                 <XAxis dataKey="date" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <Tooltip content={<CustomTooltip />} />
//                 <ReferenceLine x="Apr 16" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" label={{ value: 'Forecast Start', position: 'top', fill: '#7a8daa', fontSize: 11 }} />
//                 <Line type="monotone" dataKey="actual" stroke="#00d4ff" strokeWidth={2.5} dot={{ r: 4, fill: '#00d4ff' }} connectNulls={false} name="Actual" />
//                 <Line type="monotone" dataKey="predicted" stroke="#a855f7" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4, fill: '#a855f7' }} name="Predicted" />
//                 <Line type="monotone" dataKey="upper" stroke="#00ff88" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Upper" />
//                 <Line type="monotone" dataKey="lower" stroke="#00ff88" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Lower" />
//               </LineChart>
//             )}
//           </ResponsiveContainer>
//         </div>

//         {/* Restock Intelligence */}
//         <div className="ml-card">
//           <div className="ml-card-header">
//             <div>
//               <h3 className="chart-title">Restock Intelligence</h3>
//               <p className="chart-sub">AI-recommended reorder timeline</p>
//             </div>
//           </div>
//           <div className="restock-list">
//             {restockForecast.map((item) => (
//               <div key={item.product} className="restock-item">
//                 <div className="restock-header">
//                   <span className="restock-name">{item.product}</span>
//                   <span className={`restock-when ${item.reorderPoint === 'Today' ? 'urgent' : ''}`}>
//                     {item.reorderPoint === 'Today' ? '🔴' : '📅'} {item.reorderPoint}
//                   </span>
//                 </div>
//                 <div className="restock-bars">
//                   <div className="restock-stat">
//                     <span>Current</span>
//                     <div className="mini-bar"><div style={{ width: `${Math.min((item.currentStock / item.predictedNeed) * 100, 100)}%`, background: '#00d4ff' }}></div></div>
//                     <span className="rstat-num">{item.currentStock}</span>
//                   </div>
//                   <div className="restock-stat">
//                     <span>Needed</span>
//                     <div className="mini-bar"><div style={{ width: '100%', background: '#a855f7' }}></div></div>
//                     <span className="rstat-num">{item.predictedNeed}</span>
//                   </div>
//                 </div>
//                 <div className="confidence-row">
//                   <span>Confidence</span>
//                   <div className="confidence-bar">
//                     <div className="confidence-fill" style={{ width: `${item.confidence}%` }}></div>
//                   </div>
//                   <span className="conf-num">{item.confidence}%</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Spoilage Risk */}
//       <div className="ml-card">
//         <div className="ml-card-header">
//           <div>
//             <h3 className="chart-title">Spoilage Risk Analysis</h3>
//             <p className="chart-sub">AI-predicted risk score based on expiry, temperature & sales velocity</p>
//           </div>
//           <span className="badge-danger">2 urgent</span>
//         </div>
//         <div className="spoilage-grid">
//           {spoilageRisk.map((item) => (
//             <div key={item.product} className={`spoilage-card ${item.risk >= 80 ? 'risk-high' : item.risk >= 50 ? 'risk-med' : 'risk-low'}`}>
//               <div className="risk-header">
//                 <span className="risk-product">{item.product}</span>
//                 <span className="risk-qty">{item.qty} units</span>
//               </div>
//               <div className="risk-meter">
//                 <div className="risk-track">
//                   <div className="risk-fill" style={{
//                     width: `${item.risk}%`,
//                     background: item.risk >= 80 ? '#ff4757' : item.risk >= 50 ? '#ffb800' : '#00ff88'
//                   }}></div>
//                 </div>
//                 <span className="risk-pct" style={{
//                   color: item.risk >= 80 ? '#ff4757' : item.risk >= 50 ? '#ffb800' : '#00ff88'
//                 }}>{item.risk}%</span>
//               </div>
//               <div className="risk-action">
//                 {item.risk >= 80
//                   ? <AlertCircle size={13} color="#ff4757" />
//                   : <CheckCircle size={13} color={item.risk >= 50 ? '#ffb800' : '#00ff88'} />
//                 }
//                 <span>{item.action}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



















import React, { useState } from 'react';
import { Brain, Zap, RefreshCw, AlertCircle, CheckCircle, Send } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { submitInventory } from '../services/api';
import './MLPredictions.css';

const spoilageRisk = [
  { product: 'Paneer Fresh 200g', risk: 92, qty: 38, action: 'Immediate markdown' },
  { product: 'Whipping Cream 250ml', risk: 74, qty: 45, action: 'Promotional offer' },
  { product: 'Dahi Plain 400g', risk: 48, qty: 280, action: 'Monitor closely' },
  { product: 'Full Cream Milk 500ml', risk: 31, qty: 1200, action: 'No action needed' },
  { product: 'Butter Salted 100g', risk: 12, qty: 720, action: 'No action needed' },
];

const restockForecast = [
  { product: 'Full Cream Milk 500ml', currentStock: 2840, predictedNeed: 5100, reorderPoint: 'Apr 17', confidence: 94 },
  { product: 'Paneer Fresh 200g', currentStock: 38, predictedNeed: 400, reorderPoint: 'Today', confidence: 97 },
  { product: 'Ghee Clarified 500ml', currentStock: 14, predictedNeed: 200, reorderPoint: 'Today', confidence: 99 },
  { product: 'Dahi Plain 400g', currentStock: 1140, predictedNeed: 1800, reorderPoint: 'Apr 18', confidence: 88 },
];

const modelMetrics = [
  { label: 'Demand Forecast Accuracy', value: '94.2%', color: 'cyan' },
  { label: 'Spoilage Detection Precision', value: '89.7%', color: 'green' },
  { label: 'Restock Prediction F1', value: '91.5%', color: 'purple' },
  { label: 'Avg. Prediction Latency', value: '142ms', color: 'yellow' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#131c33', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px' }}>
        <p style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => p.value != null && (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: {p.value?.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const defaultForm = {
  product: '',
  brand: '',
  opening_stock: '',
  units_sold: '',
  selling_price_inr: '',
  production_date: '',
};

export default function MLPredictions() {
  const [selectedProduct, setSelectedProduct] = useState('Full Cream Milk 500ml');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Prediction form state
  const [form, setForm] = useState(defaultForm);
  const [submitting, setSubmitting] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [predictionError, setPredictionError] = useState(null);

  // Build 7-day chart data safely from weekly predictions
  const weeklyChartData = predictionResult?.weekly_predictions
    ? predictionResult.weekly_predictions.map((val, idx) => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + idx + 1);
        return {
          date: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
          predicted: val,
        };
      })
    : [
        { date: 'Apr 14', actual: 4200, predicted: 4100, lower: 3800, upper: 4400 },
        { date: 'Apr 15', actual: 4600, predicted: 4500, lower: 4200, upper: 4800 },
        { date: 'Apr 16', actual: null, predicted: 5100, lower: 4700, upper: 5500 },
        { date: 'Apr 17', actual: null, predicted: 4800, lower: 4400, upper: 5200 },
        { date: 'Apr 18', actual: null, predicted: 5600, lower: 5100, upper: 6100 },
        { date: 'Apr 19', actual: null, predicted: 6200, lower: 5600, upper: 6800 },
        { date: 'Apr 20', actual: null, predicted: 5900, lower: 5300, upper: 6500 },
      ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1800);
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    setPredictionError(null);

    // Basic validation
    if (!form.product || !form.brand || !form.opening_stock || !form.units_sold || !form.selling_price_inr || !form.production_date) {
      setPredictionError('Please fill in all fields before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        product: form.product,
        brand: form.brand,
        opening_stock: parseInt(form.opening_stock, 10),
        units_sold: parseInt(form.units_sold, 10),
        selling_price_inr: parseFloat(form.selling_price_inr),
        production_date: form.production_date,
      };
      const result = await submitInventory(payload);
      setPredictionResult(result);
      setForm(defaultForm);
    } catch (err) {
      setPredictionError('Failed to get prediction: ' + err.message + '. Make sure Flask ML and Spring Boot services are running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ml-page fade-in">
      <div className="page-header">
        <div>
          <div className="page-title-row">
            <h1 className="page-title">ML Predictions</h1>
            <span className="ml-badge">
              <Zap size={12} /> Flask AI Engine
            </span>
          </div>
          <p className="page-subtitle">Demand forecasting, spoilage detection & restock intelligence</p>
        </div>
        <div className="header-actions">
          <button className={`btn-secondary ${isRefreshing ? 'refreshing' : ''}`} onClick={handleRefresh}>
            <RefreshCw size={14} className={isRefreshing ? 'spin' : ''} />
            {isRefreshing ? 'Updating...' : 'Refresh Models'}
          </button>
        </div>
      </div>

      {/* Model Metrics */}
      <div className="metrics-row">
        {modelMetrics.map((m) => (
          <div key={m.label} className={`metric-card metric-card--${m.color}`}>
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Live Prediction Form */}
      <div className="ml-card" style={{ marginBottom: 24 }}>
        <div className="ml-card-header">
          <div>
            <h3 className="chart-title">Run Live ML Prediction</h3>
            <p className="chart-sub">Submit inventory data → Spring Boot → Flask ML → Daily &amp; Weekly demand</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
          {[
            { name: 'product', label: 'Product Name', placeholder: 'e.g. Full Cream Milk', type: 'text' },
            { name: 'brand', label: 'Brand', placeholder: 'e.g. Amul', type: 'text' },
            { name: 'opening_stock', label: 'Opening Stock (units)', placeholder: 'e.g. 500', type: 'number' },
            { name: 'units_sold', label: 'Units Sold', placeholder: 'e.g. 120', type: 'number' },
            { name: 'selling_price_inr', label: 'Selling Price (₹)', placeholder: 'e.g. 32', type: 'number' },
            { name: 'production_date', label: 'Production Date', placeholder: '', type: 'date' },
          ].map(f => (
            <div key={f.name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: '#7a8daa', fontWeight: 600 }}>{f.label}</label>
              <input
                type={f.type}
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                placeholder={f.placeholder}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8,
                  padding: '10px 12px',
                  color: '#e2e8f0',
                  fontSize: 13,
                  outline: 'none',
                  colorScheme: 'dark',
                }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <Send size={14} />
            {submitting ? 'Running Prediction...' : 'Get ML Prediction'}
          </button>

          {predictionError && (
            <span style={{ color: '#ff4757', fontSize: 13 }}>⚠ {predictionError}</span>
          )}
        </div>

        {/* Result Display */}
        {predictionResult && (
          <div style={{
            marginTop: 20, padding: 20,
            background: 'rgba(0,212,255,0.06)',
            border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: 12,
          }}>
            <h4 style={{ color: '#00d4ff', marginBottom: 12, fontSize: 14, fontWeight: 700 }}>
              ✅ Prediction Result
            </h4>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <div>
                <div style={{ color: '#7a8daa', fontSize: 12, marginBottom: 4 }}>Daily Demand</div>
                <div style={{ color: '#00ff88', fontSize: 28, fontWeight: 700 }}>
                  {predictionResult.daily_prediction} <span style={{ fontSize: 14, color: '#7a8daa' }}>units</span>
                </div>
              </div>
              {predictionResult.weekly_predictions && (
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ color: '#7a8daa', fontSize: 12, marginBottom: 6 }}>7-Day Forecast</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {predictionResult.weekly_predictions.map((val, i) => (
                      <div key={i} style={{
                        background: 'rgba(168,85,247,0.15)',
                        border: '1px solid rgba(168,85,247,0.3)',
                        borderRadius: 8, padding: '6px 12px', textAlign: 'center'
                      }}>
                        <div style={{ color: '#7a8daa', fontSize: 10 }}>Day {i + 1}</div>
                        <div style={{ color: '#a855f7', fontSize: 15, fontWeight: 700 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Demand Forecast Chart */}
      <div className="ml-grid">
        <div className="ml-card ml-card--wide">
          <div className="ml-card-header">
            <div>
              <h3 className="chart-title">7-Day Demand Forecast</h3>
              <p className="chart-sub">
                {predictionResult
                  ? 'Live prediction — submitted product'
                  : `Units predicted with confidence intervals · ${selectedProduct}`}
              </p>
            </div>
            {!predictionResult && (
              <select
                value={selectedProduct}
                onChange={e => setSelectedProduct(e.target.value)}
                className="filter-select"
              >
                <option>Full Cream Milk 500ml</option>
                <option>Paneer Fresh 200g</option>
                <option>Dahi Plain 400g</option>
                <option>Butter Salted 100g</option>
              </select>
            )}
          </div>
          {!predictionResult && (
            <div className="forecast-legend">
              <span><span className="fl-dot" style={{ background: '#00d4ff' }}></span>Actual</span>
              <span><span className="fl-dot" style={{ background: '#a855f7' }}></span>Predicted</span>
              <span><span className="fl-dot fl-dot--dash" style={{ background: '#00ff88' }}></span>Confidence Band</span>
              <span className="forecast-tag">Apr 15 →</span>
            </div>
          )}
          <ResponsiveContainer width="100%" height={240}>
            {predictionResult ? (
              <BarChart data={weeklyChartData}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="predicted" fill="#a855f7" radius={[6, 6, 0, 0]} name="Predicted Demand" />
              </BarChart>
            ) : (
              <LineChart data={weeklyChartData}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#7a8daa', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine x="Apr 16" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" label={{ value: 'Forecast Start', position: 'top', fill: '#7a8daa', fontSize: 11 }} />
                <Line type="monotone" dataKey="actual" stroke="#00d4ff" strokeWidth={2.5} dot={{ r: 4, fill: '#00d4ff' }} connectNulls={false} name="Actual" />
                <Line type="monotone" dataKey="predicted" stroke="#a855f7" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4, fill: '#a855f7' }} name="Predicted" />
                <Line type="monotone" dataKey="upper" stroke="#00ff88" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Upper" />
                <Line type="monotone" dataKey="lower" stroke="#00ff88" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Lower" />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Restock Intelligence */}
        <div className="ml-card">
          <div className="ml-card-header">
            <div>
              <h3 className="chart-title">Restock Intelligence</h3>
              <p className="chart-sub">AI-recommended reorder timeline</p>
            </div>
          </div>
          <div className="restock-list">
            {restockForecast.map((item) => (
              <div key={item.product} className="restock-item">
                <div className="restock-header">
                  <span className="restock-name">{item.product}</span>
                  <span className={`restock-when ${item.reorderPoint === 'Today' ? 'urgent' : ''}`}>
                    {item.reorderPoint === 'Today' ? '🔴' : '📅'} {item.reorderPoint}
                  </span>
                </div>
                <div className="restock-bars">
                  <div className="restock-stat">
                    <span>Current</span>
                    <div className="mini-bar"><div style={{ width: `${Math.min((item.currentStock / item.predictedNeed) * 100, 100)}%`, background: '#00d4ff' }}></div></div>
                    <span className="rstat-num">{item.currentStock}</span>
                  </div>
                  <div className="restock-stat">
                    <span>Needed</span>
                    <div className="mini-bar"><div style={{ width: '100%', background: '#a855f7' }}></div></div>
                    <span className="rstat-num">{item.predictedNeed}</span>
                  </div>
                </div>
                <div className="confidence-row">
                  <span>Confidence</span>
                  <div className="confidence-bar">
                    <div className="confidence-fill" style={{ width: `${item.confidence}%` }}></div>
                  </div>
                  <span className="conf-num">{item.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spoilage Risk */}
      <div className="ml-card">
        <div className="ml-card-header">
          <div>
            <h3 className="chart-title">Spoilage Risk Analysis</h3>
            <p className="chart-sub">AI-predicted risk score based on expiry, temperature & sales velocity</p>
          </div>
          <span className="badge-danger">2 urgent</span>
        </div>
        <div className="spoilage-grid">
          {spoilageRisk.map((item) => (
            <div key={item.product} className={`spoilage-card ${item.risk >= 80 ? 'risk-high' : item.risk >= 50 ? 'risk-med' : 'risk-low'}`}>
              <div className="risk-header">
                <span className="risk-product">{item.product}</span>
                <span className="risk-qty">{item.qty} units</span>
              </div>
              <div className="risk-meter">
                <div className="risk-track">
                  <div className="risk-fill" style={{
                    width: `${item.risk}%`,
                    background: item.risk >= 80 ? '#ff4757' : item.risk >= 50 ? '#ffb800' : '#00ff88'
                  }}></div>
                </div>
                <span className="risk-pct" style={{
                  color: item.risk >= 80 ? '#ff4757' : item.risk >= 50 ? '#ffb800' : '#00ff88'
                }}>{item.risk}%</span>
              </div>
              <div className="risk-action">
                {item.risk >= 80
                  ? <AlertCircle size={13} color="#ff4757" />
                  : <CheckCircle size={13} color={item.risk >= 50 ? '#ffb800' : '#00ff88'} />
                }
                <span>{item.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
