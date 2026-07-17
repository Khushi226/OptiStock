const BASE_URL = 'http://localhost:8080';

// ─── Inventory ───────────────────────────────────────────────────────────────
export async function submitInventory(payload) {
  const res = await fetch(`${BASE_URL}/api/inventory/input`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Inventory submit failed: ${res.status}`);
  return res.json();
}

// ─── Dashboard ───────────────────────────────────────────────────────────────
export async function getDashboardStats() {
  const res = await fetch(`${BASE_URL}/api/dashboard/stats`);
  if (!res.ok) throw new Error(`Dashboard stats failed: ${res.status}`);
  return res.json();
}

export async function getDashboardForecast() {
  const res = await fetch(`${BASE_URL}/api/dashboard/forecast`);
  if (!res.ok) throw new Error(`Forecast failed: ${res.status}`);
  return res.json();
}

export async function getStockStatus() {
  const res = await fetch(`${BASE_URL}/api/dashboard/stock-status`);
  if (!res.ok) throw new Error(`Stock status failed: ${res.status}`);
  return res.json();
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export async function login(credentials) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!res.ok) throw new Error(`Login failed: ${res.status}`);
  return res.json();
}

export async function signup(userData) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error(`Signup failed: ${res.status}`);
  return res.json();
}

export async function getUserById(id) {
  const res = await fetch(`http://localhost:8080/auth/${id}`);
  if (!res.ok) throw new Error(`Get user failed: ${res.status}`);
  return res.json();
}
