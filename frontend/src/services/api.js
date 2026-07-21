// const BASE_URL = 'http://localhost:8080';

// // ─── Inventory ───────────────────────────────────────────────────────────────
// export async function submitInventory(payload) {
//   const res = await fetch(`${BASE_URL}/api/inventory/input`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });
//   if (!res.ok) throw new Error(`Inventory submit failed: ${res.status}`);
//   return res.json();
// }

// // ─── Dashboard ───────────────────────────────────────────────────────────────
// export async function getDashboardStats() {
//   const res = await fetch(`${BASE_URL}/api/dashboard/stats`);
//   if (!res.ok) throw new Error(`Dashboard stats failed: ${res.status}`);
//   return res.json();
// }

// export async function getDashboardForecast() {
//   const res = await fetch(`${BASE_URL}/api/dashboard/forecast`);
//   if (!res.ok) throw new Error(`Forecast failed: ${res.status}`);
//   return res.json();
// }

// export async function getStockStatus() {
//   const res = await fetch(`${BASE_URL}/api/dashboard/stock-status`);
//   if (!res.ok) throw new Error(`Stock status failed: ${res.status}`);
//   return res.json();
// }

// // ─── Auth ─────────────────────────────────────────────────────────────────────
// export async function login(credentials) {
//   const res = await fetch(`${BASE_URL}/auth/login`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(credentials),
//   });
//   if (!res.ok) throw new Error(`Login failed: ${res.status}`);
//   return res.json();
// }

// export async function signup(userData) {
//   const res = await fetch(`${BASE_URL}/auth/signup`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(userData),
//   });
//   if (!res.ok) throw new Error(`Signup failed: ${res.status}`);
//   return res.json();
// }

// export async function getUserById(id) {
//   const res = await fetch(`http://localhost:8080/auth/${id}`);
//   if (!res.ok) throw new Error(`Get user failed: ${res.status}`);
//   return res.json();
// }







const BASE_URL = 'http://localhost:8080';

// Helper function to extract auth token safely
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// Generic fetch wrapper for clean error handling
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: getAuthHeaders(),
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message = errorData?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}

// ─── Inventory & Products ───────────────────────────────────────────────────
export async function submitInventory(payload) {
  return request('/api/inventory/input', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Added to resolve Inventory.js compilation error
export async function getProducts() {
  return request('/api/inventory/products');
}

// Added to resolve Inventory.js compilation error
export async function deleteProduct(id) {
  return request(`/api/inventory/products/${id}`, {
    method: 'DELETE',
  });
}

// ─── Demand Forecasting (ML) ─────────────────────────────────────────────────
export async function getForecast(payload) {
  return request('/api/v1/forecast', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// ─── Dashboard ───────────────────────────────────────────────────────────────
export async function getDashboardStats() {
  return request('/api/dashboard/stats');
}

export async function getDashboardForecast() {
  return request('/api/dashboard/forecast');
}

export async function getStockStatus() {
  return request('/api/dashboard/stock-status');
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export async function login(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function signup(userData) {
  return request('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export async function getUserById(id) {
  return request(`/auth/${id}`);
}