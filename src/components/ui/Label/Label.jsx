import React from 'react';
import './Label.css';

const Label = React.forwardRef(({ 
  className = '', 
  children, 
  htmlFor,
  ...props 
}, ref) => {
  return (
    <label
      ref={ref}
      className={`label ${className}`}
      htmlFor={htmlFor}
      {...props}
    >
      {children}
    </label>
  );
});

Label.displayName = 'Label';

export { Label };
