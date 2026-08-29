export default function Loader({ label = 'Loading…', fullWidth = true }) {
  return (
    <div className="loader-wrap" style={fullWidth ? { width: '100%' } : undefined} role="status">
      <span className="loader-ring" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid-products" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton skeleton-card" />
      ))}
    </div>
  );
}
