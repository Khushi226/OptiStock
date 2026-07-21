// import React, { useState } from 'react';
// import { Search, Filter, Plus, Edit2, Trash2, Eye, ChevronDown } from 'lucide-react';
// import './Inventory.css';

// const inventoryData = [
//   { id: 1, sku: 'MLK-FCM-500', name: 'Full Cream Milk 500ml', category: 'Milk', stock: 2840, threshold: 500, expiry: '2026-04-15', batch: 'B2404-01', supplier: 'Amul Gujarat', price: 32, status: 'ok' },
//   { id: 2, sku: 'PNR-FRH-200', name: 'Paneer Fresh 200g', category: 'Paneer', stock: 38, threshold: 100, expiry: '2026-04-14', batch: 'B2404-02', supplier: 'Mother Dairy', price: 85, status: 'low' },
//   { id: 3, sku: 'BTR-SLT-100', name: 'Butter Salted 100g', category: 'Butter', stock: 720, threshold: 200, expiry: '2026-05-10', batch: 'B2403-08', supplier: 'Amul Gujarat', price: 55, status: 'ok' },
//   { id: 4, sku: 'YGT-PLN-400', name: 'Dahi Plain 400g', category: 'Yogurt', stock: 1140, threshold: 300, expiry: '2026-04-17', batch: 'B2404-03', supplier: 'Nestle India', price: 48, status: 'ok' },
//   { id: 5, sku: 'GHE-CLR-500', name: 'Ghee Clarified 500ml', category: 'Ghee', stock: 14, threshold: 50, expiry: '2026-10-01', batch: 'B2402-05', supplier: 'Patanjali', price: 480, status: 'critical' },
//   { id: 6, sku: 'LSS-MNG-200', name: 'Lassi Mango 200ml', category: 'Beverages', stock: 560, threshold: 150, expiry: '2026-04-20', batch: 'B2404-04', supplier: 'Amul Gujarat', price: 25, status: 'ok' },
//   { id: 7, sku: 'CHD-SLC-200', name: 'Cheddar Slice 200g', category: 'Cheese', stock: 22, threshold: 80, expiry: '2026-05-05', batch: 'B2403-11', supplier: 'Kraft Heinz', price: 240, status: 'low' },
//   { id: 8, sku: 'CRM-WHP-250', name: 'Whipping Cream 250ml', category: 'Cream', stock: 45, threshold: 120, expiry: '2026-04-19', batch: 'B2404-05', supplier: 'Amul Gujarat', price: 130, status: 'low' },
//   { id: 9, sku: 'MLK-SKM-1L', name: 'Skimmed Milk 1L', category: 'Milk', stock: 1890, threshold: 400, expiry: '2026-04-16', batch: 'B2404-06', supplier: 'Mother Dairy', price: 58, status: 'ok' },
//   { id: 10, sku: 'ICE-VNL-500', name: 'Vanilla Ice Cream 500ml', category: 'Frozen', stock: 320, threshold: 100, expiry: '2026-08-01', batch: 'B2403-14', supplier: 'Amul Gujarat', price: 195, status: 'ok' },
// ];

// const categories = ['All', 'Milk', 'Paneer', 'Butter', 'Yogurt', 'Ghee', 'Cheese', 'Cream', 'Beverages', 'Frozen'];

// const statusConfig = {
//   ok: { label: 'In Stock', class: 'status-ok' },
//   low: { label: 'Low Stock', class: 'status-low' },
//   critical: { label: 'Critical', class: 'status-critical' },
// };

// export default function Inventory() {
//   const [search, setSearch] = useState('');
//   const [category, setCategory] = useState('All');
//   const [statusFilter, setStatusFilter] = useState('All');
//   const [sortBy, setSortBy] = useState('name');

//   const filtered = inventoryData
//     .filter(item => {
//       const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
//         item.sku.toLowerCase().includes(search.toLowerCase());
//       const matchCat = category === 'All' || item.category === category;
//       const matchStatus = statusFilter === 'All' || item.status === statusFilter.toLowerCase();
//       return matchSearch && matchCat && matchStatus;
//     })
//     .sort((a, b) => {
//       if (sortBy === 'stock') return a.stock - b.stock;
//       if (sortBy === 'expiry') return new Date(a.expiry) - new Date(b.expiry);
//       return a.name.localeCompare(b.name);
//     });

//   const expiryDays = (dateStr) => {
//     const diff = new Date(dateStr) - new Date();
//     return Math.ceil(diff / (1000 * 60 * 60 * 24));
//   };

//   return (
//     <div className="inventory fade-in">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Inventory</h1>
//           <p className="page-subtitle">{inventoryData.length} SKUs across {categories.length - 1} categories</p>
//         </div>
//         <div className="header-actions">
//           <button className="btn-secondary">Export CSV</button>
//           <button className="btn-primary"><Plus size={16} /> Add Product</button>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="inv-filters">
//         <div className="inv-search">
//           <Search size={15} />
//           <input
//             placeholder="Search by name or SKU..."
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//           />
//         </div>
//         <div className="filter-group">
//           <select value={category} onChange={e => setCategory(e.target.value)} className="filter-select">
//             {categories.map(c => <option key={c}>{c}</option>)}
//           </select>
//           <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="filter-select">
//             <option>All</option>
//             <option>Ok</option>
//             <option>Low</option>
//             <option>Critical</option>
//           </select>
//           <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="filter-select">
//             <option value="name">Sort: Name</option>
//             <option value="stock">Sort: Stock</option>
//             <option value="expiry">Sort: Expiry</option>
//           </select>
//         </div>
//       </div>

//       {/* Category Tabs */}
//       <div className="cat-tabs">
//         {categories.map(c => (
//           <button
//             key={c}
//             className={`cat-tab ${category === c ? 'active' : ''}`}
//             onClick={() => setCategory(c)}
//           >{c}</button>
//         ))}
//       </div>

//       {/* Table */}
//       <div className="inv-table-wrapper">
//         <table className="inv-table">
//           <thead>
//             <tr>
//               <th>Product</th>
//               <th>SKU</th>
//               <th>Category</th>
//               <th>Stock</th>
//               <th>Expiry</th>
//               <th>Batch</th>
//               <th>Price</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map(item => {
//               const days = expiryDays(item.expiry);
//               return (
//                 <tr key={item.id} className={`inv-row ${item.status === 'critical' ? 'row-critical' : ''}`}>
//                   <td>
//                     <div className="product-cell">
//                       <div className="product-avatar">{item.category.charAt(0)}</div>
//                       <div>
//                         <div className="product-name">{item.name}</div>
//                         <div className="product-supplier">{item.supplier}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td><code className="sku-code">{item.sku}</code></td>
//                   <td><span className="category-badge">{item.category}</span></td>
//                   <td>
//                     <div className="stock-cell">
//                       <span className={`stock-num ${item.stock <= item.threshold ? 'stock-low' : ''}`}>{item.stock.toLocaleString()}</span>
//                       <div className="stock-bar">
//                         <div className="stock-fill" style={{
//                           width: `${Math.min((item.stock / (item.threshold * 10)) * 100, 100)}%`,
//                           background: item.status === 'critical' ? '#ff4757' : item.status === 'low' ? '#ffb800' : '#00d4ff'
//                         }}></div>
//                       </div>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="expiry-cell">
//                       <span className={`expiry-date ${days <= 2 ? 'expiry-urgent' : days <= 5 ? 'expiry-warning' : ''}`}>
//                         {item.expiry}
//                       </span>
//                       <span className="expiry-days">{days}d left</span>
//                     </div>
//                   </td>
//                   <td><span className="batch-code">{item.batch}</span></td>
//                   <td><span className="price-cell">₹{item.price}</span></td>
//                   <td><span className={`status-badge ${statusConfig[item.status].class}`}>{statusConfig[item.status].label}</span></td>
//                   <td>
//                     <div className="action-btns">
//                       <button className="action-btn" title="View"><Eye size={14} /></button>
//                       <button className="action-btn" title="Edit"><Edit2 size={14} /></button>
//                       <button className="action-btn action-btn--danger" title="Delete"><Trash2 size={14} /></button>
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       <div className="table-footer">
//         <span className="table-count">Showing {filtered.length} of {inventoryData.length} items</span>
//         <div className="pagination">
//           <button className="page-btn active">1</button>
//           <button className="page-btn">2</button>
//           <button className="page-btn">3</button>
//         </div>
//       </div>
//     </div>
//   );
// }













import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { getProducts, deleteProduct } from '../services/api';
import './Inventory.css';

const initialInventoryData = [
  { id: 1, sku: 'MLK-FCM-500', name: 'Full Cream Milk 500ml', category: 'Milk', stock: 2840, threshold: 500, expiry: '2026-08-15', batch: 'B2404-01', supplier: 'Amul Gujarat', price: 32, status: 'ok' },
  { id: 2, sku: 'PNR-FRH-200', name: 'Paneer Fresh 200g', category: 'Paneer', stock: 38, threshold: 100, expiry: '2026-07-24', batch: 'B2404-02', supplier: 'Mother Dairy', price: 85, status: 'low' },
  { id: 3, sku: 'BTR-SLT-100', name: 'Butter Salted 100g', category: 'Butter', stock: 720, threshold: 200, expiry: '2026-09-10', batch: 'B2403-08', supplier: 'Amul Gujarat', price: 55, status: 'ok' },
  { id: 4, sku: 'YGT-PLN-400', name: 'Dahi Plain 400g', category: 'Yogurt', stock: 1140, threshold: 300, expiry: '2026-07-27', batch: 'B2404-03', supplier: 'Nestle India', price: 48, status: 'ok' },
  { id: 5, sku: 'GHE-CLR-500', name: 'Ghee Clarified 500ml', category: 'Ghee', stock: 14, threshold: 50, expiry: '2026-12-01', batch: 'B2402-05', supplier: 'Patanjali', price: 480, status: 'critical' },
  { id: 6, sku: 'LSS-MNG-200', name: 'Lassi Mango 200ml', category: 'Beverages', stock: 560, threshold: 150, expiry: '2026-07-30', batch: 'B2404-04', supplier: 'Amul Gujarat', price: 25, status: 'ok' },
  { id: 7, sku: 'CHD-SLC-200', name: 'Cheddar Slice 200g', category: 'Cheese', stock: 22, threshold: 80, expiry: '2026-09-05', batch: 'B2403-11', supplier: 'Kraft Heinz', price: 240, status: 'low' },
  { id: 8, sku: 'CRM-WHP-250', name: 'Whipping Cream 250ml', category: 'Cream', stock: 45, threshold: 120, expiry: '2026-07-29', batch: 'B2404-05', supplier: 'Amul Gujarat', price: 130, status: 'low' },
  { id: 9, sku: 'MLK-SKM-1L', name: 'Skimmed Milk 1L', category: 'Milk', stock: 1890, threshold: 400, expiry: '2026-07-26', batch: 'B2404-06', supplier: 'Mother Dairy', price: 58, status: 'ok' },
  { id: 10, sku: 'ICE-VNL-500', name: 'Vanilla Ice Cream 500ml', category: 'Frozen', stock: 320, threshold: 100, expiry: '2026-11-01', batch: 'B2403-14', supplier: 'Amul Gujarat', price: 195, status: 'ok' },
];

const statusConfig = {
  ok: { label: 'In Stock', class: 'status-ok' },
  low: { label: 'Low Stock', class: 'status-low' },
  critical: { label: 'Critical', class: 'status-critical' },
};

export default function Inventory() {
  const [items, setItems] = useState(initialInventoryData);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(false);

  // Load backend data if available
  useEffect(() => {
    async function loadInventory() {
      setLoading(true);
      try {
        const data = await getProducts();
        if (data && data.length > 0) {
          setItems(data);
        }
      } catch (err) {
        // Fallback to initial mock data on error
      } finally {
        setLoading(false);
      }
    }
    loadInventory();
  }, []);

  // Compute dynamic categories list from current data
  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  const filtered = items
    .filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || item.category === category;
      const matchStatus = statusFilter === 'All' || item.status === statusFilter.toLowerCase();
      return matchSearch && matchCat && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'stock') return a.stock - b.stock;
      if (sortBy === 'expiry') return new Date(a.expiry) - new Date(b.expiry);
      return a.name.localeCompare(b.name);
    });

  const expiryDays = (dateStr) => {
    const diff = new Date(dateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this SKU?')) {
      try {
        await deleteProduct(id);
      } catch (err) {
        // local deletion fallback
      }
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <div className="inventory fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Inventory</h1>
          <p className="page-subtitle">{items.length} SKUs across {categories.length - 1} categories</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">Export CSV</button>
          <button className="btn-primary"><Plus size={16} /> Add Product</button>
        </div>
      </div>

      {/* Filters */}
      <div className="inv-filters">
        <div className="inv-search">
          <Search size={15} />
          <input
            placeholder="Search by name or SKU..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select value={category} onChange={e => setCategory(e.target.value)} className="filter-select">
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="filter-select">
            <option>All</option>
            <option>Ok</option>
            <option>Low</option>
            <option>Critical</option>
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="filter-select">
            <option value="name">Sort: Name</option>
            <option value="stock">Sort: Stock</option>
            <option value="expiry">Sort: Expiry</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="cat-tabs">
        {categories.map(c => (
          <button
            key={c}
            className={`cat-tab ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="inv-table-wrapper">
        <table className="inv-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Expiry</th>
              <th>Batch</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '24px' }}>Loading inventory...</td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '24px', color: '#7a8daa' }}>No products match your filters.</td>
              </tr>
            ) : (
              filtered.map(item => {
                const days = expiryDays(item.expiry);
                const currentStatus = item.status || 'ok';
                const statusMeta = statusConfig[currentStatus] || statusConfig.ok;

                return (
                  <tr key={item.id} className={`inv-row ${currentStatus === 'critical' ? 'row-critical' : ''}`}>
                    <td>
                      <div className="product-cell">
                        <div className="product-avatar">{item.category.charAt(0)}</div>
                        <div>
                          <div className="product-name">{item.name}</div>
                          <div className="product-supplier">{item.supplier || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td><code className="sku-code">{item.sku}</code></td>
                    <td><span className="category-badge">{item.category}</span></td>
                    <td>
                      <div className="stock-cell">
                        <span className={`stock-num ${item.stock <= item.threshold ? 'stock-low' : ''}`}>
                          {item.stock.toLocaleString()}
                        </span>
                        <div className="stock-bar">
                          <div className="stock-fill" style={{
                            width: `${Math.min((item.stock / (item.threshold * 10)) * 100, 100)}%`,
                            background: currentStatus === 'critical' ? '#ff4757' : currentStatus === 'low' ? '#ffb800' : '#00d4ff'
                          }}></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="expiry-cell">
                        <span className={`expiry-date ${days <= 2 ? 'expiry-urgent' : days <= 5 ? 'expiry-warning' : ''}`}>
                          {item.expiry}
                        </span>
                        <span className="expiry-days">{days}d left</span>
                      </div>
                    </td>
                    <td><span className="batch-code">{item.batch || 'N/A'}</span></td>
                    <td><span className="price-cell">₹{item.price}</span></td>
                    <td><span className={`status-badge ${statusMeta.class}`}>{statusMeta.label}</span></td>
                    <td>
                      <div className="action-btns">
                        <button className="action-btn" title="View"><Eye size={14} /></button>
                        <button className="action-btn" title="Edit"><Edit2 size={14} /></button>
                        <button 
                          className="action-btn action-btn--danger" 
                          title="Delete"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span className="table-count">Showing {filtered.length} of {items.length} items</span>
        <div className="pagination">
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
        </div>
      </div>
    </div>
  );
}
