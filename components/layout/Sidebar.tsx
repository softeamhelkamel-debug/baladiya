
import React from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, Button, Divider, IconButton, Badge, styled, alpha } from '@mui/material';
import { User } from '../../types';
import { useI18n } from '../../I18nContext';

interface SidebarProps {
  user: User;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const DRAWER_WIDTH = 320;

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.primary.main}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const Sidebar: React.FC<SidebarProps> = ({ user, currentView, onNavigate, onLogout, mobileOpen, onMobileClose }) => {
  const { t, language, setLanguage, isRTL } = useI18n();

  const navItems = [
    { id: '/', label: t('nav_dashboard'), icon: 'fa-th-large' },
    { id: '/analyze', label: t('nav_validate'), icon: 'fa-stamp' },
    { id: '/archives', label: t('nav_archives'), icon: 'fa-database' },
  ];

  const adminItems = [
    { id: '/settings', label: t('nav_settings'), icon: 'fa-sliders-h' },
  ];

  const drawerContent = (
    <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', gap: 5 }}>
      {/* Brand & Lang Toggle */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ 
            width: 56, height: 56, bgcolor: 'primary.main', borderRadius: 4, 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', transform: isRTL ? 'rotate(3deg)' : 'rotate(-3deg)', boxShadow: '0 8px 16px rgba(141, 27, 61, 0.3)'
          }}>
            <i className="fas fa-mosque text-2xl"></i>
          </Box>
          <Box>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 900, lineHeight: 1, letterSpacing: isRTL ? 0 : -1 }}>{t('brand')}</Typography>
            <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 900, textTransform: 'uppercase', letterSpacing: isRTL ? 0 : 3 }}>{t('sub_brand')}</Typography>
          </Box>
        </Box>
        <IconButton 
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          sx={{ bgcolor: 'grey.100', borderRadius: 3, width: 44, height: 44, '&:hover': { bgcolor: 'primary.main', color: 'white' } }}
        >
          <Typography variant="button" sx={{ fontWeight: 900, fontSize: '12px' }}>
            {language === 'en' ? 'ع' : 'EN'}
          </Typography>
        </IconButton>
      </Box>

      {/* Navigation */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="overline" sx={{ px: 2, color: 'text.secondary', fontWeight: 900, letterSpacing: 2, mb: 2, display: 'block' }}>{t('nav_hub')}</Typography>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {navItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton 
                onClick={() => onNavigate(item.id)}
                selected={currentView === item.id}
                sx={{
                  borderRadius: 3,
                  py: 1.5,
                  px: 2,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': { bgcolor: 'primary.dark' },
                    '& .MuiListItemIcon-root': { color: 'white' }
                  },
                  '&:not(.Mui-selected):hover': {
                    bgcolor: alpha('#8D1B3D', 0.05),
                    color: 'primary.main'
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: currentView === item.id ? 'white' : 'text.secondary' }}>
                  <i className={`fas ${item.icon} text-lg`}></i>
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Typography variant="overline" sx={{ px: 2, color: 'text.secondary', fontWeight: 900, letterSpacing: 2, mt: 4, mb: 2, display: 'block' }}>{t('nav_admin')}</Typography>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {adminItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton 
                onClick={() => onNavigate(item.id)}
                selected={currentView === item.id}
                sx={{
                  borderRadius: 3,
                  py: 1.5,
                  px: 2,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': { bgcolor: 'primary.dark' },
                    '& .MuiListItemIcon-root': { color: 'white' }
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: currentView === item.id ? 'white' : 'text.secondary' }}>
                  <i className={`fas ${item.icon} text-lg`}></i>
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* User Profile - Interactive Link to Settings */}
      <Box 
        onClick={() => onNavigate('/settings')}
        sx={{ 
          p: 3, bgcolor: 'primary.main', borderRadius: 6, color: 'white', position: 'relative', overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(141, 27, 61, 0.2)',
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 40px rgba(141, 27, 61, 0.3)',
            '& .profile-overlay': { opacity: 0.2 }
          }
        }}
      >
        <Box 
          className="profile-overlay"
          sx={{ 
            position: 'absolute', top: -20, right: isRTL ? 'auto' : -20, left: isRTL ? -20 : 'auto', 
            width: 100, height: 100, bgcolor: 'white', opacity: 0.1, borderRadius: '50%',
            transition: 'opacity 0.3s ease'
          }} 
        />
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mb: 3 }}>
            <StyledBadge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: isRTL ? 'left' : 'right' }}
              variant="dot"
            >
              <Avatar 
                alt={user.name}
                src={user.avatar} 
                sx={{ 
                  width: 60, 
                  height: 60, 
                  border: '3px solid',
                  borderColor: 'secondary.main', 
                  borderRadius: 3.5, // Squircle look
                  bgcolor: 'secondary.main',
                  color: 'primary.main',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                {user.name ? user.name.charAt(0).toUpperCase() : '?'}
              </Avatar>
            </StyledBadge>
            <Box sx={{ overflow: 'hidden' }}>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 900, mb: -0.5, letterSpacing: -0.5 }}>
                {user.name}
              </Typography>
              <Typography variant="caption" noWrap sx={{ opacity: 0.8, fontWeight: 700, textTransform: 'uppercase', display: 'block', fontSize: '0.65rem', letterSpacing: 0.8 }}>
                {user.role === 'AUDITOR' ? t('role_auditor') : t('role_consultant')}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button 
              fullWidth 
              onClick={(e) => {
                e.stopPropagation(); // Don't trigger settings navigation
                onLogout();
              }}
              variant="text"
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '10px', fontWeight: 900,
                py: 1, '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' },
                borderRadius: 2
              }}
              startIcon={<i className="fas fa-sign-out-alt"></i>}
            >
              {t('nav_logout')}
            </Button>
            <IconButton 
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: 2, px: 1.5 }}
            >
              <i className="fas fa-cog text-xs"></i>
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { lg: DRAWER_WIDTH }, flexShrink: { lg: 0 }, direction: isRTL ? 'rtl' : 'ltr' }}>
      {/* Mobile Temporary Drawer */}
      <Drawer
        variant="temporary"
        anchor={isRTL ? 'right' : 'left'}
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: DRAWER_WIDTH,
            bgcolor: 'background.paper',
            border: 'none',
            boxShadow: '0 0 40px rgba(0,0,0,0.1)'
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Permanent Drawer */}
      <Drawer
        variant="permanent"
        anchor={isRTL ? 'right' : 'left'}
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: DRAWER_WIDTH, 
            borderRight: isRTL ? 'none' : '1px solid',
            borderLeft: isRTL ? '1px solid' : 'none',
            borderColor: 'divider',
            bgcolor: 'background.paper'
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
