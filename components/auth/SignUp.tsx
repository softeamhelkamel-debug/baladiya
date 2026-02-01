
import React, { useState, useRef } from 'react';
import { Box, Typography, TextField, Button, CircularProgress, InputAdornment, Alert, Avatar, IconButton, Badge } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useDispatch, useSelector } from 'react-redux';
import { authStart, authSuccess, authFailure } from '../../store/slices/authSlice';
import { authService, decodeToken } from '../../services/authService';
import { useI18n } from '../../I18nContext';
import { RootState } from '../../store/store';
import { User } from '../../types';

interface SignUpProps {
  onToggle: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onToggle }) => {
  const { t, isRTL } = useI18n();
  const dispatch = useDispatch();
  const { loading, error: authError } = useSelector((state: RootState) => state.auth);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [localError, setLocalError] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    consultancy: '',
    license: '',
    avatar: '' // Base64 string
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB Limit
        setLocalError(isRTL ? 'حجم الصورة يجب أن يكون أقل من 2 ميجابايت' : 'Image must be less than 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAvatarPreview(base64String);
        setFormData({ ...formData, avatar: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (formData.password !== formData.confirmPassword) {
      setLocalError(isRTL ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    dispatch(authStart());
    
    try {
      const response = await authService.signup(formData);
      
      const payload = decodeToken(response.accessToken);
      const userEmail = payload?.sub || formData.email;
      
      const userProfile: User = {
        name: formData.name,
        email: userEmail,
        role: 'CONSULTANT',
        consultancy: formData.consultancy,
        licenseNumber: formData.license,
        avatar: formData.avatar || `https://i.pravatar.cc/150?u=${userEmail}`
      };

      dispatch(authSuccess({
        ...response,
        user: userProfile
      }));
      
    } catch (err: any) {
      dispatch(authFailure(err.message || 'Registration failed'));
    }
  };

  const displayError = localError || authError;

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box sx={{ mb: 1, textAlign: isRTL ? 'right' : 'left' }}>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1.5, color: 'primary.main' }}>{t('auth_signup_title')}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          {t('auth_signup_desc')}
        </Typography>
      </Box>

      {/* Avatar Upload Section */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: isRTL ? 'left' : 'right' }}
          badgeContent={
            <IconButton
              onClick={() => fileInputRef.current?.click()}
              sx={{ 
                bgcolor: 'secondary.main', 
                color: 'white', 
                boxShadow: 3,
                '&:hover': { bgcolor: 'secondary.dark' },
                width: 40,
                height: 40
              }}
            >
              <i className="fas fa-camera text-sm"></i>
            </IconButton>
          }
        >
          <Avatar
            src={avatarPreview || undefined}
            sx={{ 
              width: 100, 
              height: 100, 
              border: '4px solid white', 
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              bgcolor: 'primary.light',
              fontSize: '2rem',
              fontWeight: 900
            }}
          >
            {formData.name ? formData.name.charAt(0).toUpperCase() : <i className="fas fa-user"></i>}
          </Avatar>
        </Badge>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          hidden
        />
      </Box>

      {displayError && <Alert severity="error" sx={{ borderRadius: 3, mb: 1 }}>{displayError}</Alert>}

      <Grid container spacing={3}>
        <Grid size={12}>
          <TextField 
            fullWidth label={t('auth_name')} required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-user text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField 
            fullWidth label={t('auth_consultancy')} required
            value={formData.consultancy}
            onChange={(e) => setFormData({...formData, consultancy: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-building text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField 
            fullWidth label={t('auth_license')} required
            value={formData.license}
            onChange={(e) => setFormData({...formData, license: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-id-card text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
        <Grid size={12}>
          <TextField 
            fullWidth label={t('auth_email')} type="email" required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-envelope text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField 
            fullWidth label={t('auth_password')} type="password" required
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-lock text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField 
            fullWidth 
            label={isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'} 
            type="password" 
            required
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            disabled={loading}
            InputProps={{ startAdornment: <InputAdornment position="start"><i className="fas fa-check-double text-slate-300"></i></InputAdornment> }}
          />
        </Grid>
      </Grid>

      <Button 
        fullWidth 
        type="submit" 
        variant="contained" 
        size="large" 
        disabled={loading}
        sx={{ 
          py: 2, 
          fontSize: '1rem', 
          fontWeight: 900, 
          boxShadow: '0 12px 24px rgba(141, 27, 61, 0.2)',
          '&:disabled': { bgcolor: 'primary.light', color: 'white' }
        }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : t('auth_signup_btn')}
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Button 
          variant="text" 
          color="inherit" 
          onClick={onToggle} 
          disabled={loading}
          sx={{ fontWeight: 800, color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
        >
          {t('auth_toggle_exists')}
        </Button>
      </Box>
    </Box>
  );
};

export default SignUp;
