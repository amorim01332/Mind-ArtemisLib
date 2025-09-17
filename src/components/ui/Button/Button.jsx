import React from 'react';
import './Button.css';

const Button = React.forwardRef(({ 
  className = '', 
  variant = 'default', 
  size = 'default', 
  children, 
  disabled = false,
  type = 'button',
  onClick,
  ...props 
}, ref) => {
  const baseClasses = 'btn';
  const variantClasses = {
    default: 'btn-default',
    destructive: 'btn-destructive',
    outline: 'btn-outline',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    link: 'btn-link'
  };
  const sizeClasses = {
    default: 'btn-default-size',
    sm: 'btn-sm',
    lg: 'btn-lg',
    icon: 'btn-icon'
  };

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    disabled ? 'btn-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button };
