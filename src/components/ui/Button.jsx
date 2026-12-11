import { Link } from 'react-router-dom';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const classes = [
    'gmm-btn',
    `gmm-btn--${variant}`,
    `gmm-btn--${size}`,
    fullWidth ? 'gmm-btn--full' : '',
    loading ? 'gmm-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading && <span className="gmm-btn__spinner" aria-hidden="true" />}
      {!loading && Icon && iconPosition === 'left' && <Icon size={17} strokeWidth={1.9} />}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && <Icon size={17} strokeWidth={1.9} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
}
