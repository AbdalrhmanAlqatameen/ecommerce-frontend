import { useMemo, useState } from 'react';
import { productsSync as initialProducts } from '../../services/api.js';
import { categoriesSync as categories } from '../../services/api.js';
import { formatPrice } from '../../utils/format.js';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import FormField from '../../components/forms/FormField.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { runValidators, validateRequired } from '../../utils/validators.js';

const EMPTY_FORM = { name: '', category: categories[0].id, price: '', stockQuantity: '', image: '' };

export default function AdminProducts() {
  const [items, setItems] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | null
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [disableTarget, setDisableTarget] = useState(null);
  const { showToast } = useToast();

  const filtered = useMemo(
    () =>
      items.filter((p) => {
        if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
        if (categoryFilter && p.category !== categoryFilter) return false;
        return true;
      }),
    [items, search, categoryFilter]
  );

  function openAdd() {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
    setModalMode('add');
  }

  function openEdit(product) {
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stockQuantity: String(product.stockQuantity),
      image: product.image,
    });
    setErrors({});
    setEditingId(product.id);
    setModalMode('edit');
  }

  function handleSave(e) {
    e.preventDefault();
    const nextErrors = runValidators(form, {
      name: (v) => validateRequired(v, 'Product name'),
      price: (v) => (!v || Number(v) <= 0 ? 'Enter a price greater than 0.' : ''),
      stockQuantity: (v) => (v === '' || Number(v) < 0 ? 'Enter a stock quantity of 0 or more.' : ''),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const category = categories.find((c) => c.id === form.category);

    if (modalMode === 'add') {
      const newProduct = {
        id: Math.max(0, ...items.map((p) => p.id)) + 1,
        name: form.name,
        description: 'Sample product added from the admin panel.',
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity),
        category: form.category,
        image: form.image || category.image,
        imageAlt: form.name,
        isActive: true,
      };
      setItems((current) => [newProduct, ...current]);
      showToast('Product added.', 'success');
    } else {
      setItems((current) =>
        current.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: form.name,
                category: form.category,
                price: Number(form.price),
                stockQuantity: Number(form.stockQuantity),
                image: form.image || p.image,
              }
            : p
        )
      );
      showToast('Product updated.', 'success');
    }
    setModalMode(null);
  }

  function confirmToggleActive() {
    setItems((current) =>
      current.map((p) => (p.id === disableTarget.id ? { ...p, isActive: !p.isActive } : p))
    );
    showToast(disableTarget.isActive ? 'Product disabled.' : 'Product enabled.', 'success');
    setDisableTarget(null);
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1>Products</h1>
        <Button onClick={openAdd}>+ Add product</Button>
      </div>

      <div className="admin-toolbar">
        <input
          className="input"
          type="search"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="◧" title="No products match" description="Try a different search or category." />
      ) : (
        <>
          <div className="card admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <img src={p.image} alt="" />
                    </td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td className="mono">{formatPrice(p.price)}</td>
                    <td className="mono">{p.stockQuantity}</td>
                    <td>
                      <span className={`badge badge-dot badge-${p.isActive ? 'success' : 'danger'}`}>
                        {p.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td>
                      <div className="admin-row-actions">
                        <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
                          Edit
                        </Button>
                        <Button size="sm" variant={p.isActive ? 'danger' : 'outline'} onClick={() => setDisableTarget(p)}>
                          {p.isActive ? 'Disable' : 'Enable'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="admin-cards">
            {filtered.map((p) => (
              <div className="card admin-row-card" key={p.id}>
                <div className="admin-row-card-top">
                  <strong>{p.name}</strong>
                  <span className={`badge badge-dot badge-${p.isActive ? 'success' : 'danger'}`}>
                    {p.isActive ? 'Active' : 'Disabled'}
                  </span>
                </div>
                <span className="text-muted">
                  {p.category} · <span className="mono">{formatPrice(p.price)}</span> · Stock: {p.stockQuantity}
                </span>
                <div className="admin-row-actions">
                  <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
                    Edit
                  </Button>
                  <Button size="sm" variant={p.isActive ? 'danger' : 'outline'} onClick={() => setDisableTarget(p)}>
                    {p.isActive ? 'Disable' : 'Enable'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {modalMode && (
        <Modal title={modalMode === 'add' ? 'Add product' : 'Edit product'} onClose={() => setModalMode(null)}>
          <form onSubmit={handleSave} noValidate>
            <FormField
              label="Product name"
              id="pf-name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              error={errors.name}
            />
            <div className="form-field">
              <label htmlFor="pf-category">Category</label>
              <select
                id="pf-category"
                className="select"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <FormField
              label="Price (USD)"
              id="pf-price"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              error={errors.price}
            />
            <FormField
              label="Stock quantity"
              id="pf-stock"
              type="number"
              min="0"
              required
              value={form.stockQuantity}
              onChange={(e) => setForm((f) => ({ ...f, stockQuantity: e.target.value }))}
              error={errors.stockQuantity}
            />
            <FormField
              label="Image path"
              id="pf-image"
              value={form.image}
              onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
              hint="Leave blank to use the category's default image."
            />
            <div className="modal-actions">
              <Button type="button" variant="outline" onClick={() => setModalMode(null)}>
                Cancel
              </Button>
              <Button type="submit">{modalMode === 'add' ? 'Add product' : 'Save changes'}</Button>
            </div>
          </form>
        </Modal>
      )}

      {disableTarget && (
        <ConfirmDialog
          title={disableTarget.isActive ? 'Disable product?' : 'Enable product?'}
          message={
            disableTarget.isActive
              ? `"${disableTarget.name}" will be hidden from customers instead of being deleted.`
              : `"${disableTarget.name}" will become visible to customers again.`
          }
          confirmLabel={disableTarget.isActive ? 'Disable' : 'Enable'}
          danger={disableTarget.isActive}
          onConfirm={confirmToggleActive}
          onCancel={() => setDisableTarget(null)}
        />
      )}
    </div>
  );
}
