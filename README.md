# Circuitry — E-commerce Frontend (React + Vite)

A responsive, multi-page storefront UI built with React and Vite for a training
task. This stage uses **static mock data only** — there is no real backend or
Neon database connection. That integration is planned for the next task.

## Tech stack

- **React 18** + **Vite** — app shell and dev/build tooling
- **React Router v6** (`react-router-dom`) — client-side routing
- Plain CSS with CSS variables (design tokens) — no CSS framework
- `localStorage` — cart and session persistence
- Context API (`CartContext`, `AuthContext`, `ToastContext`) — shared state

## Requirements

- Node.js 18+ and npm

## Install, run, build

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build      # production build to /dist
npm run preview    # preview the production build locally
```

## Folder structure

```
src/
  assets/         reserved for icons/logos imported directly into components
                   (product & category images are static, so they live in
                   /public/images and are referenced by path instead)
  components/
    common/       Button, Input, Modal, ConfirmDialog, Loader, Alert,
                   EmptyState, Pagination
    layout/       Navbar, Footer, SiteLayout, AdminLayout, AdminSidebar,
                   ProtectedRoute
    products/     ProductCard, CategoryCard, SearchBar, ProductFilters
    cart/         CartItemRow, CartSummary
    forms/        FormField, PasswordField
  pages/          one file per route (Home, Products, ProductDetail, Login,
                   Register, Cart, Checkout, Profile, NotFound, Unauthorized)
  pages/admin/    AdminDashboard, AdminProducts, AdminCategories, AdminOrders
  context/        CartContext, AuthContext, ToastContext
  services/       api.js — the only file (besides AuthContext) allowed to
                   import from data/; every page reads through here
  data/           products.js, categories.js, orders.js, users.js (mock data,
                   only ever imported by services/api.js)
  hooks/          useLocalStorage, useDebounce
  utils/          format.js, validators.js
  styles/         tokens.css (design system), layout.css, global.css
```

Nothing beyond small route-specific bits lives in `App.jsx` — it only
declares the router tree; every page and piece of UI is its own component.

## Pages & routes

| Route | Page |
|---|---|
| `/` | Home — hero, categories, featured & new products |
| `/products` | Product listing — search, filter, sort, pagination |
| `/products/:id` | Product detail — quantity picker, related products |
| `/cart` | Shopping cart |
| `/checkout` | Checkout form + order summary |
| `/login` | Login |
| `/register` | Create account |
| `/profile` | Account (protected) — details, order history, password |
| `/admin` | Admin dashboard (protected, admin-only) |
| `/admin/products` | Admin — manage products |
| `/admin/categories` | Admin — manage categories |
| `/admin/orders` | Admin — manage order statuses |
| `/unauthorized` | Shown when a non-admin hits an admin route |
| `*` | 404 page |

## Main reusable components

`Navbar`, `Footer`, `ProductCard`, `CategoryCard`, `SearchBar`,
`ProductFilters`, `Button`, `FormField` / `PasswordField`, `Modal` /
`ConfirmDialog`, `Loader` / `SkeletonGrid`, `Alert`, `EmptyState`,
`Pagination`, `ProtectedRoute`, `AdminSidebar`.

## Demo accounts (no real secrets)

| Role | Email | Password |
|---|---|---|
| Customer | `customer@demo.test` | `customer123` |
| Admin | `admin@demo.test` | `admin123` |

You can also register a new customer account from `/register` — it's stored
only in `localStorage` for your browser.

## Notes on state & storage

- The cart (`CartContext`) stores `{ productId, quantity }` pairs in
  `localStorage`. Subtotals and totals are **derived at render time** from
  cart items + live product data — no separate total is ever stored, so it
  can't drift out of sync with quantities.
- Login session is stored in `localStorage` so refreshing the page keeps you
  logged in; `ProtectedRoute` redirects anonymous users to `/login` and
  non-admins away from `/admin` to `/unauthorized`.
- Admin product/category/order edits live in local component `state` only
  (per the task's "no backend yet" scope) — refreshing the admin pages
  resets them to the seed data in `src/data`.

## Mock data

- 20 products across 5 categories (`src/data/products.js`), including 2
  out-of-stock items and a range of prices for filtering/sorting.
- 5 categories (`src/data/categories.js`).
- 5 sample orders with different statuses (`src/data/orders.js`).
- 1 demo customer + 1 demo admin (`src/data/users.js`).

## Data access layer (`src/services/api.js`)

Every page/component reads data through `src/services/api.js`, never by
importing `src/data/*.js` directly (the only exceptions are `AuthContext`,
kept as a synchronous local-only demo login on purpose, and `api.js` itself,
which is the one place allowed to import the mock data).

Each function in `api.js` — `fetchProducts`, `fetchProductById`,
`fetchCategories`, `fetchOrders`, `login`, `register`, etc. — already returns
a `Promise` and resolves after a short simulated delay, exactly like a real
`fetch()` call would. Pages like `Home`, `Products`, and `ProductDetail`
already call these functions inside `useEffect` and drive their
Loading/Error/Ready states off the result.

**Connecting to the real API (next task)** should only require editing the
bodies of the functions in `src/services/api.js` — swapping the mock-data
lookup for a `fetch(`${API_BASE_URL}/...`)` call — with no changes needed in
any page or component. `VITE_API_BASE_URL` is already wired up via
`.env.example`; copy it to `.env` and set it once the backend is live.

> **Note:** I wasn't able to read the schema/endpoints from your backend
> repo (`Secure-E-Commerce-API`) directly — GitHub blocks automated access to
> repo contents, and the repo didn't surface in search either. So the field
> names below (`stockQuantity`, `category`, `isActive`, etc.) are my best
> generic guess, not a guaranteed match to your actual Postgres/Neon schema.
> If you paste your model definitions or a sample response from `/products`,
> I'll align `src/data/*.js` and `api.js` to the exact field names your API
> returns.

## Known limitation of this submission

This project was scaffolded and edited in a sandboxed environment without
internet access, so `npm install` / `npm run build` could not be executed
here to produce the "first successful run" screenshot, a production build,
or a live preview link. Every changed file was reviewed manually and
syntax-checked, but **please run `npm install && npm run dev` locally to do
the manual QA pass, take the required Desktop/Tablet/Mobile screenshots, and
record the walkthrough video** before submitting.
