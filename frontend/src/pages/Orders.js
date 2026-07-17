import React, { useState } from 'react';
import { Plus, Search, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import './Orders.css';

const ordersData = [
  { id: 'ORD-2604-001', date: '2026-04-13', supplier: 'Amul Gujarat', items: 8, value: 48200, status: 'delivered', eta: '—' },
  { id: 'ORD-2604-002', date: '2026-04-13', supplier: 'Mother Dairy', items: 4, value: 22800, status: 'in-transit', eta: 'Today 6PM' },
  { id: 'ORD-2604-003', date: '2026-04-12', supplier: 'Nestle India', items: 2, value: 15600, status: 'processing', eta: 'Apr 15' },
  { id: 'ORD-2604-004', date: '2026-04-12', supplier: 'Patanjali', items: 6, value: 38900, status: 'delivered', eta: '—' },
  { id: 'ORD-2604-005', date: '2026-04-11', supplier: 'Kraft Heinz', items: 3, value: 64500, status: 'cancelled', eta: '—' },
  { id: 'ORD-2604-006', date: '2026-04-11', supplier: 'Amul Gujarat', items: 10, value: 72100, status: 'delivered', eta: '—' },
  { id: 'ORD-2604-007', date: '2026-04-10', supplier: 'Mother Dairy', items: 5, value: 31400, status: 'in-transit', eta: 'Apr 14 9AM' },
];

const statusConfig = {
  'delivered': { label: 'Delivered', icon: CheckCircle, color: 'green' },
  'in-transit': { label: 'In Transit', icon: Truck, color: 'cyan' },
  'processing': { label: 'Processing', icon: Clock, color: 'yellow' },
  'cancelled': { label: 'Cancelled', icon: XCircle, color: 'red' },
};

export default function Orders() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const counts = {
    All: ordersData.length,
    delivered: ordersData.filter(o => o.status === 'delivered').length,
    'in-transit': ordersData.filter(o => o.status === 'in-transit').length,
    processing: ordersData.filter(o => o.status === 'processing').length,
    cancelled: ordersData.filter(o => o.status === 'cancelled').length,
  };

  const filtered = ordersData.filter(o => {
    const matchS = o.id.includes(search) || o.supplier.toLowerCase().includes(search.toLowerCase());
    const matchF = statusFilter === 'All' || o.status === statusFilter;
    return matchS && matchF;
  });

  return (
    <div className="orders-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">Purchase orders and delivery tracking</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary"><Plus size={16} /> New Order</button>
        </div>
      </div>

      <div className="order-status-tabs">
        {Object.entries(counts).map(([key, count]) => (
          <button
            key={key}
            className={`order-tab ${statusFilter === key ? 'active' : ''} order-tab--${key}`}
            onClick={() => setStatusFilter(key)}
          >
            {key === 'All' ? 'All Orders' : statusConfig[key]?.label || key}
            <span className="tab-count">{count}</span>
          </button>
        ))}
      </div>

      <div className="orders-table-wrapper">
        <div className="orders-search">
          <Search size={14} />
          <input placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Supplier</th>
              <th>Items</th>
              <th>Value</th>
              <th>ETA</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => {
              const sc = statusConfig[order.status];
              const Icon = sc.icon;
              return (
                <tr key={order.id} className="order-row">
                  <td><span className="order-id">{order.id}</span></td>
                  <td><span className="order-date">{order.date}</span></td>
                  <td><span className="order-supplier">{order.supplier}</span></td>
                  <td><span className="order-items">{order.items} items</span></td>
                  <td><span className="order-value">₹{order.value.toLocaleString()}</span></td>
                  <td><span className="order-eta">{order.eta}</span></td>
                  <td>
                    <span className={`order-status order-status--${sc.color}`}>
                      <Icon size={12} /> {sc.label}
                    </span>
                  </td>
                  <td>
                    <button className="btn-view">View</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
