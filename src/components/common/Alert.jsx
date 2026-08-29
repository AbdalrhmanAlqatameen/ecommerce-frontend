import Button from './Button.jsx';

const ICON = { success: '✓', error: '!', info: 'i' };

export default function Alert({ type = 'info', children, onRetry }) {
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span className="alert-icon" aria-hidden="true">
        {ICON[type]}
      </span>
      <div style={{ flex: 1 }}>
        <div>{children}</div>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} style={{ marginTop: '0.6rem' }}>
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}
