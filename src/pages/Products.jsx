import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../services/api.js';
import ProductCard from '../components/products/ProductCard.jsx';
import ProductFilters from '../components/products/ProductFilters.jsx';
import { SkeletonGrid } from '../components/common/Loader.jsx';
import Alert from '../components/common/Alert.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Pagination from '../components/common/Pagination.jsx';

const PAGE_SIZE = 8;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState('loading'); // loading | error | ready
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    stock: '',
    sort: '',
  });

  // Goes through the same fetchProducts() call the rest of the app uses, so
  // this becomes a real network request with no changes here once the
  // backend is connected in the next task.
  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    // Small simulated failure rate so the Error state is reachable and demonstrable.
    const shouldFail = attempt % 6 === 5;

    (shouldFail ? Promise.reject(new Error('Simulated network error')) : fetchProducts())
      .then((list) => {
        if (cancelled) return;
        setProducts(list);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  // Keep the URL's ?search= and ?category= in sync so links and back/forward work.
  useEffect(() => {
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.category) params.category = filters.category;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.category]);

  // Re-sync from URL when navigated from a category/search link elsewhere in the app.
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlCategory = searchParams.get('category') || '';
    setFilters((f) => (f.search === urlSearch && f.category === urlCategory ? f : { ...f, search: urlSearch, category: urlCategory }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.search && !p.name.toLowerCase().includes(filters.search.trim().toLowerCase())) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
      if (filters.stock === 'in' && p.stockQuantity <= 0) return false;
      if (filters.stock === 'out' && p.stockQuantity > 0) return false;
      return true;
    });

    switch (filters.sort) {
      case 'name-asc':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        list = [...list].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return list;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleClear() {
    setFilters({ search: '', category: '', minPrice: '', maxPrice: '', stock: '', sort: '' });
  }

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Catalog</span>
          <h2>All products</h2>
        </div>
      </div>

      <ProductFilters filters={filters} onChange={setFilters} onClear={handleClear} resultCount={filtered.length} />

      {status === 'loading' && <SkeletonGrid count={8} />}

      {status === 'error' && (
        <Alert type="error" onRetry={() => setAttempt((a) => a + 1)}>
          We couldn't load the product catalog. Please try again.
        </Alert>
      )}

      {status === 'ready' && filtered.length === 0 && (
        <EmptyState
          icon="⌕"
          title="No matching products"
          description="Try a different search term or clear your filters."
          action={
            <button type="button" className="btn btn-outline" onClick={handleClear}>
              Clear all filters
            </button>
          }
        />
      )}

      {status === 'ready' && filtered.length > 0 && (
        <>
          <div className="grid-products">
            {pageItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
