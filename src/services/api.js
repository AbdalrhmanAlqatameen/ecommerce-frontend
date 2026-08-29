// -----------------------------------------------------------------------------
// Centralized data-access layer.
//
// Every page/component talks to the "backend" only through the functions
// below, never by importing files from `src/data/` directly. Right now each
// function resolves from local mock data (wrapped in a Promise + a small
// artificial delay so loading states are real and testable). In the next
// task — once the REST API from the previous phase is wired up — only the
// bodies of these functions need to change to real `fetch()` calls against
// `API_BASE_URL`. No page or component should need to change.
//
// Example of what a function will look like after the real integration:
//
//   export function fetchProducts(params = {}) {
//     const query = new URLSearchParams(params).toString();
//     return fetch(`${API_BASE_URL}/products?${query}`).then((res) => {
//       if (!res.ok) throw new Error('Failed to load products');
//       return res.json();
//     });
//   }
// -----------------------------------------------------------------------------

import { products as productsData, getProductById as findProductById } from '../data/products.js';
import { categories as categoriesData, getCategoryById as findCategoryById } from '../data/categories.js';
import { initialOrders, orderStatuses } from '../data/orders.js';
import { demoUsers, findUserByCredentials, findUserByEmail } from '../data/users.js';

// Set VITE_API_BASE_URL in a .env file once the real backend is connected.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const SIMULATED_DELAY_MS = 350;

function resolveAfter(value, delay = SIMULATED_DELAY_MS) {
  return new Promise((resolve) => setTimeout(() => resolve(value), delay));
}

function rejectAfter(message, delay = SIMULATED_DELAY_MS) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), delay));
}

// ---------------------------------------------------------------------------
// Products — GET /products, GET /products/:id
// ---------------------------------------------------------------------------

/** Returns every product. Filtering/sorting stays client-side for now, same
 * as it would with `?search=&category=&sort=` query params later. */
export function fetchProducts() {
  return resolveAfter([...productsData]);
}

export function fetchProductById(id) {
  const product = findProductById(id);
  if (!product) return rejectAfter('Product not found');
  return resolveAfter(product);
}

/** Synchronous lookup, kept for places that must derive state on every
 * render (e.g. cart totals) without an extra loading state. */
export function getProductByIdSync(id) {
  return findProductById(id);
}

// ---------------------------------------------------------------------------
// Categories — GET /categories
// ---------------------------------------------------------------------------

export function fetchCategories() {
  return resolveAfter([...categoriesData]);
}

export function fetchCategoryById(id) {
  return resolveAfter(findCategoryById(id) || null);
}

export function getCategoryByIdSync(id) {
  return findCategoryById(id);
}

// Raw synchronous snapshots — for small dropdowns/filters and admin screens
// that seed their own local editable state and don't need a loading spinner.
export const categoriesSync = categoriesData;
export const productsSync = productsData;
export const ordersSync = initialOrders;
export const orderStatusesSync = orderStatuses;
export const demoUsersSync = demoUsers;

// ---------------------------------------------------------------------------
// Auth — POST /auth/login, POST /auth/register
// ---------------------------------------------------------------------------

export function login(email, password) {
  const user = findUserByCredentials(email, password);
  if (!user) return rejectAfter('Invalid email or password.');
  const { password: _pw, ...safeUser } = user;
  return resolveAfter(safeUser);
}

export function register(payload) {
  if (findUserByEmail(payload.email)) {
    return rejectAfter('An account with this email already exists.');
  }
  // Demo-only: nothing is persisted server-side yet. Shaped to match what a
  // real POST /auth/register response (user + role) will look like.
  const { password: _pw, ...safeUser } = payload;
  return resolveAfter({ id: `u${Date.now()}`, role: 'customer', ...safeUser });
}

// ---------------------------------------------------------------------------
// Orders — GET /orders, GET /orders?userId=, POST /orders
// ---------------------------------------------------------------------------

export function fetchOrders(userId) {
  const orders = userId ? initialOrders.filter((o) => o.userId === userId) : [...initialOrders];
  return resolveAfter(orders);
}

export function fetchOrderStatuses() {
  return resolveAfter([...orderStatuses]);
}

// ---------------------------------------------------------------------------
// Admin — GET /admin/users (demo only, never call this for real user lists)
// ---------------------------------------------------------------------------

export function fetchDemoUsers() {
  return resolveAfter(demoUsers.map(({ password, ...user }) => user));
}
