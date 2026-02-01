
import React, { useState } from 'react';
import { Box, Typography, Paper, IconButton } from '@mui/material';
import SignIn from './auth/SignIn';
import SignUp from './auth/SignUp';
import { useI18n } from '../I18nContext';

const Auth: React.FC = () => {
  const { t, language, setLanguage, isRTL } = useI18n();
  const [isLoginView, setIsLoginView] = useState(true);

  const toggleView = () => setIsLoginView(!isLoginView);

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      bgcolor: 'background.default', 
      p: { xs: 2, md: 4 }, 
      position: 'relative', 
      overflow: 'hidden',
      direction: isRTL ? 'rtl' : 'ltr'
    }}>
      {/* Floating Language Selector */}
      <Box sx={{ 
        position: 'absolute', 
        top: 24, 
        right: isRTL ? 'auto' : 24, 
        left: isRTL ? 24 : 'auto', 
        zIndex: 10 
      }}>
        <IconButton 
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          sx={{ 
            bgcolor: 'background.paper', 
            borderRadius: 3, 
            width: 48, 
            height: 48, 
            boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
            '&:hover': { bgcolor: 'primary.main', color: 'white' } 
          }}
        >
          <Typography variant="button" sx={{ fontWeight: 900, fontSize: '14px' }}>
            {language === 'en' ? 'ع' : 'EN'}
          </Typography>
        </IconButton>
      </Box>

      {/* Dynamic Background Ornaments */}
      <Box sx={{ 
        position: 'absolute', top: '-10%', left: '-10%', width: '50%', height: '50%', 
        bgcolor: 'primary.main', opacity: 0.05, borderRadius: '50%', filter: 'blur(120px)' 
      }} />
      <Box sx={{ 
        position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', 
        bgcolor: 'secondary.main', opacity: 0.1, borderRadius: '50%', filter: 'blur(100px)' 
      }} />

      <Paper elevation={0} sx={{ 
        maxWidth: 1000, 
        width: '100%', 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        borderRadius: 8, 
        overflow: 'hidden', 
        boxShadow: '0 32px 64px rgba(0,0,0,0.12)', 
        border: '1px solid white',
        minHeight: 650,
        position: 'relative',
        zIndex: 1
      }}>
        {/* Left Branding Panel */}
        <Box sx={{ 
          width: { xs: '100%', md: '50%' }, 
          p: { xs: 5, md: 8 }, 
          color: 'white', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between',
          position: 'relative',
          order: isRTL ? 2 : 1
        }} className="qatar-gradient">
          <Box>
            <Box sx={{ 
              width: 72, height: 72, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 4, 
              display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 5, 
              backdropFilter: 'blur(12px)', boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
            }}>
              <i className="fas fa-mosque text-3xl"></i>
            </Box>
            <Typography variant="h2" sx={{ fontWeight: 900, mb: 3, letterSpacing: isRTL ? 0 : -2, lineHeight: 1.1 }}>{t('auth_branding_title')}</Typography>
            <Typography variant="body1" sx={{ opacity: 0.85, lineHeight: 1.7, fontWeight: 500, fontSize: '1.1rem' }}>
              {t('auth_branding_desc')}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, my: 6 }}>
            {[
              { icon: 'fa-shield-alt', text: t('auth_cert1') },
              { icon: 'fa-bolt', text: t('auth_cert2') },
              { icon: 'fa-university', text: t('auth_cert3') }
            ].map((item, idx) => (
              <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <Box sx={{ 
                  width: 44, height: 44, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.15)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center' 
                }}>
                  <i className={`fas ${item.icon} text-secondary`}></i>
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{item.text}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            pt: 4, borderTop: '1px solid rgba(255,255,255,0.15)' 
          }}>
            <Typography variant="overline" sx={{ opacity: 0.6, fontWeight: 900, letterSpacing: isRTL ? 0 : 2.5 }}>{t('auth_ministry')}</Typography>
            <Box 
              component="img" 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Flag_of_Qatar.svg/1200px-Flag_of_Qatar.svg.png" 
              sx={{ height: 18, borderRadius: 0.5, boxShadow: 1 }} 
            />
          </Box>
        </Box>

        {/* Right Form Panel */}
        <Box sx={{ 
          width: { xs: '100%', md: '50%' }, 
          p: { xs: 5, md: 8 }, 
          bgcolor: 'background.paper', 
          display: 'flex', 
          flexDirection: 'column',
          justifyContent: 'center',
          order: isRTL ? 1 : 2
        }}>
          {isLoginView ? (
            <SignIn onToggle={toggleView} />
          ) : (
            <SignUp onToggle={toggleView} />
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default Auth;
