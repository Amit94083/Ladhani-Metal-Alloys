import { useRef, useCallback } from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  ...props
}) {
  const btnRef = useRef(null);

  const handleRipple = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${e.clientX - rect.left - diameter / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - diameter / 2}px`;
    ripple.className = 'ripple-effect';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }, []);

  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-sm',
    lg: 'px-9 py-4 text-base',
  };

  const variantClasses = {
    primary:
      'bg-accent text-white hover:bg-accent-dark shadow-lg shadow-accent/25 hover:shadow-accent/40',
    outline:
      'bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-white',
    secondary:
      'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white',
    dark:
      'bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/25',
    white:
      'bg-white text-primary hover:bg-gray-100 shadow-lg shadow-black/10',
    ghost:
      'bg-transparent text-accent hover:bg-accent/10',
  };

  const classes = `ripple relative inline-flex items-center justify-center gap-2 font-semibold rounded-full
    transition-all duration-300 cursor-pointer overflow-hidden
    ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const handleClick = (e) => {
    handleRipple(e);
    onClick?.(e);
  };

  if (href) {
    return (
      <a ref={btnRef} href={href} className={classes} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button ref={btnRef} className={classes} onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
