import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ initialValue = '', large = false }) {
  const [term, setTerm] = useState(initialValue);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (term.trim()) params.set('search', term.trim());
    navigate(`/products${params.toString() ? `?${params.toString()}` : ''}`);
  }

  return (
    <form className={`search-bar ${large ? 'search-bar-lg' : ''}`} onSubmit={handleSubmit} role="search">
      <label htmlFor="site-search" className="visually-hidden">
        Search products
      </label>
      <span className="search-bar-icon" aria-hidden="true">
        ⌕
      </span>
      <input
        id="site-search"
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search headphones, laptops, watches…"
      />
      <button type="submit" className="btn btn-primary btn-sm">
        Search
      </button>
    </form>
  );
}
