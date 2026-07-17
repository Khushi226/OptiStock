import React, { useState } from 'react';
import { MapPin, Phone, Mail, Star, Plus, TrendingUp } from 'lucide-react';
import './Suppliers.css';

const suppliers = [
  {
    id: 1, name: 'Amul Gujarat', code: 'SUP-AMU', contact: 'Rajesh Patel', phone: '+91 98765 43210',
    email: 'rajesh@amul.com', location: 'Anand, Gujarat', category: 'Full Range', rating: 4.8,
    activeOrders: 3, totalOrders: 142, onTimeRate: 97, lastOrder: '2026-04-13', status: 'active',
    products: ['Milk', 'Butter', 'Ghee', 'Ice Cream', 'Lassi'],
  },
  {
    id: 2, name: 'Mother Dairy', code: 'SUP-MTH', contact: 'Suresh Sharma', phone: '+91 91234 56789',
    email: 'suresh@motherdairy.in', location: 'Delhi NCR', category: 'Milk & Paneer', rating: 4.6,
    activeOrders: 2, totalOrders: 98, onTimeRate: 94, lastOrder: '2026-04-12', status: 'active',
    products: ['Milk', 'Paneer', 'Dahi', 'Lassi'],
  },
  {
    id: 3, name: 'Nestle India', code: 'SUP-NES', contact: 'Priya Menon', phone: '+91 88001 23456',
    email: 'priya@nestle.in', location: 'Gurgaon, Haryana', category: 'Yogurt & Cream', rating: 4.5,
    activeOrders: 1, totalOrders: 54, onTimeRate: 91, lastOrder: '2026-04-12', status: 'active',
    products: ['Yogurt', 'Cream', 'Condensed Milk'],
  },
  {
    id: 4, name: 'Patanjali Dairy', code: 'SUP-PAT', contact: 'Ankit Verma', phone: '+91 76543 21098',
    email: 'ankit@patanjali.com', location: 'Haridwar, Uttarakhand', category: 'Ghee & Butter', rating: 4.2,
    activeOrders: 0, totalOrders: 37, onTimeRate: 88, lastOrder: '2026-04-11', status: 'active',
    products: ['Ghee', 'Butter', 'Cow Milk'],
  },
  {
    id: 5, name: 'Kraft Heinz', code: 'SUP-KRF', contact: 'Meera Iyer', phone: '+91 99887 65432',
    email: 'meera@kraftheinz.in', location: 'Mumbai, Maharashtra', category: 'Cheese', rating: 4.4,
    activeOrders: 0, totalOrders: 28, onTimeRate: 85, lastOrder: '2026-04-10', status: 'inactive',
    products: ['Cheddar', 'Processed Cheese', 'Cheese Spread'],
  },
  {
    id: 6, name: 'Heritage Foods', code: 'SUP-HER', contact: 'Deepak Rao', phone: '+91 70001 22334',
    email: 'deepak@heritagefood.in', location: 'Hyderabad, Telangana', category: 'Regional Dairy', rating: 4.3,
    activeOrders: 1, totalOrders: 19, onTimeRate: 90, lastOrder: '2026-04-09', status: 'active',
    products: ['Buttermilk', 'Flavoured Milk', 'Peda'],
  },
];

const StarRating = ({ value }) => (
  <div className="star-rating">
    {[1,2,3,4,5].map(s => (
      <Star key={s} size={13} fill={s <= Math.floor(value) ? '#ffb800' : 'none'} color={s <= Math.floor(value) ? '#ffb800' : '#4a5a7a'} />
    ))}
    <span className="star-num">{value}</span>
  </div>
);

export default function Suppliers() {
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');

  const filtered = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="suppliers-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Suppliers</h1>
          <p className="page-subtitle">{suppliers.filter(s => s.status === 'active').length} active suppliers</p>
        </div>
        <div className="header-actions">
          <div className="view-toggle">
            <button className={`vt-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}>Grid</button>
            <button className={`vt-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</button>
          </div>
          <button className="btn-primary"><Plus size={16} /> Add Supplier</button>
        </div>
      </div>

      <div className="sup-search-bar">
        <input
          placeholder="Search suppliers by name or location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="sup-search-input"
        />
      </div>

      <div className={`suppliers-${view}`}>
        {filtered.map(sup => (
          <div key={sup.id} className={`supplier-card supplier-card--${view} ${sup.status === 'inactive' ? 'inactive' : ''}`}>
            <div className="sup-header">
              <div className="sup-avatar">{sup.name.charAt(0)}{sup.name.split(' ')[1]?.charAt(0)}</div>
              <div className="sup-info">
                <div className="sup-name">{sup.name}</div>
                <div className="sup-code">{sup.code}</div>
              </div>
              <span className={`sup-status ${sup.status === 'active' ? 'status-active' : 'status-inactive'}`}>
                {sup.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="sup-meta">
              <span><MapPin size={13} /> {sup.location}</span>
              <span><Phone size={13} /> {sup.phone}</span>
              <span><Mail size={13} /> {sup.email}</span>
            </div>

            <div className="sup-products">
              {sup.products.map(p => <span key={p} className="product-tag">{p}</span>)}
            </div>

            <div className="sup-stats">
              <div className="sup-stat">
                <span className="sup-stat-val">{sup.totalOrders}</span>
                <span className="sup-stat-lbl">Total Orders</span>
              </div>
              <div className="sup-stat">
                <span className="sup-stat-val">{sup.activeOrders}</span>
                <span className="sup-stat-lbl">Active</span>
              </div>
              <div className="sup-stat">
                <span className={`sup-stat-val ${sup.onTimeRate < 90 ? 'warn-text' : 'ok-text'}`}>{sup.onTimeRate}%</span>
                <span className="sup-stat-lbl">On-Time</span>
              </div>
            </div>

            <div className="sup-footer">
              <StarRating value={sup.rating} />
              <div className="sup-actions">
                <button className="btn-view">View</button>
                <button className="btn-primary" style={{ padding: '7px 14px', fontSize: 12 }}>Order</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
