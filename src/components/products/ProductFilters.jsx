import { useState } from 'react';
import { categoriesSync as categories } from '../../services/api.js';
import Button from '../common/Button.jsx';

export default function ProductFilters({ filters, onChange, onClear, resultCount }) {
  const [open, setOpen] = useState(false);

  function update(patch) {
    onChange({ ...filters, ...patch });
  }

  const body = (
    <div className="filters-body">
      <div className="filters-group">
        <label htmlFor="filter-search">Search</label>
        <input
          id="filter-search"
          className="input"
          type="search"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          placeholder="Product name…"
        />
      </div>

      <div className="filters-group">
        <label htmlFor="filter-category">Category</label>
        <select
          id="filter-category"
          className="select"
          value={filters.category}
          onChange={(e) => update({ category: e.target.value })}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-group">
        <label htmlFor="filter-min">Min price</label>
        <input
          id="filter-min"
          className="input"
          type="number"
          min="0"
          value={filters.minPrice}
          onChange={(e) => update({ minPrice: e.target.value })}
          placeholder="0"
        />
      </div>

      <div className="filters-group">
        <label htmlFor="filter-max">Max price</label>
        <input
          id="filter-max"
          className="input"
          type="number"
          min="0"
          value={filters.maxPrice}
          onChange={(e) => update({ maxPrice: e.target.value })}
          placeholder="1500"
        />
      </div>

      <div className="filters-group">
        <label htmlFor="filter-stock">Availability</label>
        <select
          id="filter-stock"
          className="select"
          value={filters.stock}
          onChange={(e) => update({ stock: e.target.value })}
        >
          <option value="">All</option>
          <option value="in">In stock</option>
          <option value="out">Out of stock</option>
        </select>
      </div>

      <div className="filters-group">
        <label htmlFor="filter-sort">Sort by</label>
        <select
          id="filter-sort"
          className="select"
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="">Featured</option>
          <option value="name-asc">Name (A–Z)</option>
          <option value="name-desc">Name (Z–A)</option>
          <option value="price-asc">Price (low to high)</option>
          <option value="price-desc">Price (high to low)</option>
        </select>
      </div>

      <Button variant="outline" size="sm" onClick={onClear} className="filters-clear">
        Clear all filters
      </Button>
    </div>
  );

  return (
    <div className="filters-panel">
      <div className="filters-toolbar">
        <span className="text-muted">
          <strong>{resultCount}</strong> {resultCount === 1 ? 'product' : 'products'} found
        </span>
        <Button
          variant="outline"
          size="sm"
          className="filters-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {open ? 'Hide filters ▲' : 'Filters ▼'}
        </Button>
      </div>
      <div className={`filters-collapsible ${open ? 'is-open' : ''}`}>{body}</div>
    </div>
  );
}
