import { useState } from 'react';
import { categoriesSync as initialCategories } from '../../services/api.js';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import FormField from '../../components/forms/FormField.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { validateRequired, runValidators } from '../../utils/validators.js';

export default function AdminCategories() {
  const [items, setItems] = useState(initialCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  function openAdd() {
    setForm({ name: '', description: '' });
    setErrors({});
    setModalOpen(true);
  }

  function handleSave(e) {
    e.preventDefault();
    const nextErrors = runValidators(form, { name: (v) => validateRequired(v, 'Category name') });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setItems((current) => [
      ...current,
      {
        id: form.name.toLowerCase().replace(/\s+/g, '-'),
        name: form.name,
        description: form.description || 'Sample category added from the admin panel.',
        image: '/images/smarthome.svg',
      },
    ]);
    showToast('Category added.', 'success');
    setModalOpen(false);
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1>Categories</h1>
        <Button onClick={openAdd}>+ Add category</Button>
      </div>

      <div className="grid-categories">
        {items.map((c) => (
          <div className="card category-card" key={c.id} style={{ pointerEvents: 'none' }}>
            <img src={c.image} alt="" aria-hidden="true" />
            <div className="category-card-body">
              <h3>{c.name}</h3>
              <p className="text-muted">{c.description}</p>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <Modal title="Add category" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave} noValidate>
            <FormField
              label="Category name"
              id="cat-name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              error={errors.name}
            />
            <FormField
              label="Description"
              id="cat-desc"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
            <div className="modal-actions">
              <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add category</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
