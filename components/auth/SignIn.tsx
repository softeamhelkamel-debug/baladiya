
import React, { useState } from 'react';
import { Box, Typography, TextField, Button, CircularProgress, InputAdornment, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { authStart, authSuccess, authFailure } from '../../store/slices/authSlice';
import { authService, decodeToken } from '../../services/authService';
import { useI18n } from '../../I18nContext';
import { RootState } from '../../store/store';
import { User } from '../../types';

interface SignInProps {
  onToggle: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onToggle }) => {
  const { t, isRTL } = useI18n();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(authStart());
    
    try {
      const response = await authService.login(email, password);
      
      // If the backend returns a full user object, use it. Otherwise construct from token.
      let userProfile: User;
      
      if (response.user) {
        userProfile = response.user;
      } else {
        const payload = decodeToken(response.accessToken);
        const userEmail = payload?.sub || email;
        const userRole = payload?.role || (userEmail.includes('baladiya.gov.qa') ? 'AUDITOR' : 'CONSULTANT');
        
        userProfile = {
          name: userEmail.split('@')[0],
          email: userEmail,
          role: userRole,
          avatar: `https://i.pravatar.cc/150?u=${userEmail}`
        };
      }

      // Atomic dispatch for tokens AND user profile
      dispatch(authSuccess({
        ...response,
        user: userProfile
      }));
      
    } catch (err: any) {
      dispatch(authFailure(err.message || 'Authentication failed'));
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box sx={{ mb: 2, textAlign: isRTL ? 'right' : 'left' }}>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1.5, color: 'primary.main' }}>{t('auth_welcome')}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          {t('auth_signin_desc')}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ borderRadius: 3, mb: 1 }}>{error}</Alert>}

      <TextField 
        fullWidth 
        label={t('auth_email')} 
        type="email" 
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
        InputProps={{ 
          startAdornment: <InputAdornment position="start"><i className="fas fa-envelope text-slate-300"></i></InputAdornment> 
        }}
      />
      
      <TextField 
        fullWidth 
        label={t('auth_password')} 
        type="password" 
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={loading}
        InputProps={{ 
          startAdornment: <InputAdornment position="start"><i className="fas fa-lock text-slate-300"></i></InputAdornment> 
        }}
      />

      <Button 
        fullWidth 
        type="submit" 
        variant="contained" 
        size="large" 
        disabled={loading}
        sx={{ 
          py: 2.2, 
          mt: 2, 
          fontSize: '1rem', 
          fontWeight: 900, 
          boxShadow: '0 12px 24px rgba(141, 27, 61, 0.2)',
          '&:disabled': { bgcolor: 'primary.light', color: 'white' }
        }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : t('auth_signin_btn')}
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Button 
          variant="text" 
          color="inherit" 
          onClick={onToggle} 
          disabled={loading}
          sx={{ fontWeight: 800, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
        >
          {t('auth_toggle_new')}
        </Button>
      </Box>
    </Box>
  );
};

export default SignIn;
