// import React, { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Restore session from localStorage on app boot
//   useEffect(() => {
//     const stored = localStorage.getItem('optistock_user');
//     if (stored) {
//       try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem('optistock_user'); }
//     }
//     setLoading(false);
//   }, []);

//   const saveUser = (userData) => {
//     setUser(userData);
//     localStorage.setItem('optistock_user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('optistock_user');
//   };

//   const refreshUser = async () => {
//     if (!user?.id) return;
//     try {
//       const res = await fetch(`http://localhost:8080/auth/${user.id}`);
//       if (res.ok) {
//         const updated = await res.json();
//         saveUser(updated);
//       }
//     } catch (e) { /* backend offline — keep cached */ }
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, saveUser, logout, refreshUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }








import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Restore session on startup
  useEffect(() => {
    const stored = localStorage.getItem('optistock_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('optistock_user');
      }
    }
    setLoading(false);
  }, []);

  // 2. Save session helper
  const saveUser = (userData) => {
    setUser(userData);
    localStorage.setItem('optistock_user', JSON.stringify(userData));
  };

  // 3. Logout helper
  const logout = () => {
    setUser(null);
    localStorage.removeItem('optistock_user');
  };

  // 4. Refresh user details safely
  const refreshUser = async () => {
    if (!user?.id) return;
    try {
      const res = await fetch(`http://localhost:8080/auth/${user.id}`, {
        headers: {
          'Authorization': `Bearer ${user.token || ''}`,
          'Content-Type': 'application/json'
        }
      });
      if (res.ok) {
        const updated = await res.json();
        saveUser(updated);
      }
    } catch (e) {
      // Backend offline — keep cached user state
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, saveUser, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}