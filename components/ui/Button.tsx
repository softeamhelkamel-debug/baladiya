
import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from '@mui/material';

// Refactored to use MUI Button internally while maintaining the same interface for compatibility
// Fix: Omit 'variant' from MuiButtonProps as we are overriding it with custom values
interface ButtonProps extends Omit<MuiButtonProps, 'size' | 'variant'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  icon, 
  fullWidth, 
  ...props 
}) => {
  const getMuiVariant = () => {
    switch (variant) {
      case 'outline': return 'outlined';
      case 'ghost': return 'text';
      default: return 'contained';
    }
  };

  const getMuiColor = () => {
    switch (variant) {
      case 'secondary': return 'secondary';
      default: return 'primary';
    }
  };

  return (
    <MuiButton
      variant={getMuiVariant() as any}
      color={getMuiColor() as any}
      fullWidth={fullWidth}
      disabled={isLoading || props.disabled}
      size={size === 'sm' ? 'small' : size === 'lg' ? 'large' : 'medium'}
      startIcon={isLoading ? <CircularProgress size={16} color="inherit" /> : icon ? <i className={`fas ${icon}`}></i> : null}
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
