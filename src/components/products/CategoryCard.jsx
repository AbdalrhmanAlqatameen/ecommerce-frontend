import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/products?category=${category.id}`} className="category-card card">
      <img src={category.image} alt="" aria-hidden="true" />
      <div className="category-card-body">
        <h3>{category.name}</h3>
        <p className="text-muted">{category.description}</p>
      </div>
    </Link>
  );
}
