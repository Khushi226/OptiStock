// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import {
//   LayoutDashboard, Package, Brain, ShoppingCart,
//   Truck, BarChart3, Bell, ChevronLeft, ChevronRight, Droplets, Settings
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import './Sidebar.css';

// const navItems = [
//   { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
//   { to: '/inventory',   icon: Package,         label: 'Inventory' },
//   { to: '/predictions', icon: Brain,           label: 'ML Predictions' },
//   { to: '/orders',      icon: ShoppingCart,    label: 'Orders' },
//   { to: '/suppliers',   icon: Truck,           label: 'Suppliers' },
//   { to: '/reports',     icon: BarChart3,       label: 'Reports' },
//   { to: '/alerts',      icon: Bell,            label: 'Alerts', badge: 3 },
// ];

// export default function Sidebar({ collapsed, setCollapsed }) {
//   const { user } = useAuth();

//   const initials = user?.name
//     ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
//     : 'U';

//   return (
//     <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
//       <div className="sidebar-logo">
//         <div className="logo-icon">
//           <Droplets size={22} />
//         </div>
//         {!collapsed && (
//           <div className="logo-text">
//             <span className="logo-name">DairyIQ</span>
//             <span className="logo-sub">Smart Inventory</span>
//           </div>
//         )}
//       </div>

//       <nav className="sidebar-nav">
//         {navItems.map(({ to, icon: Icon, label, badge }) => (
//           <NavLink
//             key={to}
//             to={to}
//             className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
//             title={collapsed ? label : ''}
//           >
//             <span className="nav-icon">
//               <Icon size={20} />
//               {badge && <span className="nav-badge">{badge}</span>}
//             </span>
//             {!collapsed && <span className="nav-label">{label}</span>}
//           </NavLink>
//         ))}
//       </nav>

//       <div className="sidebar-footer">
//         {!collapsed && (
//           <NavLink
//             to="/settings"
//             className={({ isActive }) => `user-card user-card-link ${isActive ? 'user-card-active' : ''}`}
//             title="Settings"
//           >
//             <div className="user-avatar">{initials}</div>
//             <div className="user-info">
//               <span className="user-name">{user?.name || 'User'}</span>
//               <span className="user-role">Admin</span>
//             </div>
//             <Settings size={14} className="user-settings-icon" />
//           </NavLink>
//         )}
//         {collapsed && (
//           <NavLink to="/settings" className="nav-item" title="Settings" style={{ width: '100%', justifyContent: 'center' }}>
//             <Settings size={20} />
//           </NavLink>
//         )}
//         <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
//           {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//         </button>
//       </div>
//     </aside>
//   );
// }











import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Package, Brain, ShoppingCart,
  Truck, BarChart3, Bell, ChevronLeft, ChevronRight, Droplets, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/inventory',   icon: Package,         label: 'Inventory' },
  { to: '/predictions', icon: Brain,           label: 'ML Predictions' },
  { to: '/orders',      icon: ShoppingCart,    label: 'Orders' },
  { to: '/suppliers',   icon: Truck,           label: 'Suppliers' },
  { to: '/reports',     icon: BarChart3,       label: 'Reports' },
  { to: '/alerts',      icon: Bell,            label: 'Alerts', badge: 3 },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Droplets size={22} />
        </div>
        {!collapsed && (
          <div className="logo-text">
            <span className="logo-name">DairyIQ</span>
            <span className="logo-sub">Smart Inventory</span>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={collapsed ? label : ''}
          >
            <span className="nav-icon">
              <Icon size={20} />
              {badge && <span className="nav-badge">{badge}</span>}
            </span>
            {!collapsed && <span className="nav-label">{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed ? (
          <NavLink
            to="/settings"
            className={({ isActive }) => `user-card user-card-link ${isActive ? 'user-card-active' : ''}`}
            title="Settings"
          >
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <span className="user-name">{user?.name || 'User'}</span>
              <span className="user-role">{user?.role || 'Admin'}</span>
            </div>
            <Settings size={14} className="user-settings-icon" />
          </NavLink>
        ) : (
          <NavLink 
            to="/settings" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} 
            title="Settings" 
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Settings size={20} />
          </NavLink>
        )}

        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}