
import React from 'react';
import { Chip } from '@mui/material';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'neutral';
  dot?: boolean;
}

const Badge: React.FC<BadgeProps> = ({ label, variant = 'neutral', dot }) => {
  const getColor = () => {
    switch (variant) {
      case 'success': return 'success';
      case 'danger': return 'error';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'default';
    }
  };

  return (
    <Chip 
      label={label}
      color={getColor()}
      size="small"
      variant="outlined"
      sx={{ 
        fontWeight: 900, 
        textTransform: 'uppercase', 
        letterSpacing: 1.5,
        fontSize: '10px',
        borderRadius: 2,
        px: 1,
        bgcolor: `${getColor()}.light`,
        opacity: 0.9
      }}
    />
  );
};

export default Badge;
