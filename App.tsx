
import React, { useState, useMemo } from 'react';
import { ThemeProvider, CssBaseline, Box, AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store/store';
import { logout } from './store/slices/authSlice';
import { authService } from './services/authService';
import { getTheme } from './theme';
import Dashboard from './components/Dashboard';
import PlanAnalyzer from './components/PlanAnalyzer';
import ReportView from './components/ReportView';
import Auth from './components/Auth';
import Sidebar from './components/layout/Sidebar';
import { ValidationReport } from './types';
import { I18nProvider, useI18n } from './I18nContext';

const AppContent: React.FC = () => {
  const { t, isRTL } = useI18n();
  const dispatch = useDispatch();
  const { user, isAuthenticated, refreshToken } = useSelector((state: RootState) => state.auth);
  
  const [currentView, setCurrentView] = useState('/');
  const [currentReport, setCurrentReport] = useState<ValidationReport | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = async () => {
    try {
      if (refreshToken && navigator.onLine) {
        await authService.logout(refreshToken);
      }
    } catch (e) {
      console.error("Backend logout failed", e);
    } finally {
      dispatch(logout());
    }
  };

  const navigateTo = (view: string) => {
    setCurrentView(view);
    setCurrentReport(null);
    setMobileOpen(false); // Close drawer on navigation (mobile)
  };

  const renderContent = () => {
    if (currentReport) {
      return <ReportView report={currentReport} onBack={() => setCurrentReport(null)} />;
    }

    switch (currentView) {
      case '/': return <Dashboard />;
      case '/analyze': return <PlanAnalyzer onAnalysisComplete={setCurrentReport} />;
      case '/archives': return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 3, color: 'text.secondary' }}>
          <Box sx={{ width: 128, height: 128, bgcolor: 'background.paper', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
             <i className="fas fa-box-open text-6xl opacity-20"></i>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
             <h2 className="text-2xl font-black text-slate-800">{t('nav_archives')}</h2>
             <p className="text-slate-500 mt-2 font-medium">No archived plans available in current session.</p>
          </Box>
        </Box>
      );
      case '/settings': return (
        <Box sx={{ maxWidth: 800, bgcolor: 'background.paper', p: 5, borderRadius: 6, border: '1px solid', borderColor: 'divider' }}>
          <h1 className="text-3xl font-black text-slate-800 mb-8 flex items-center">
             <i className={`fas fa-cogs ${isRTL ? 'ml-4' : 'mr-4'} text-qatar-maroon`}></i>
             {t('nav_settings')}
          </h1>
          <Box sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
            <h3 className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-widest">Active Regulations</h3>
            <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 1 }}>
                <span className="font-bold">QCS 2014 v4.2</span>
                <span className="text-emerald-500 text-xs font-black">ACTIVE</span>
            </Box>
          </Box>
        </Box>
      );
      default: return <Dashboard />;
    }
  };

  // Guard: If not authenticated or user profile is missing, show Auth
  if (!isAuthenticated || !user) {
    return <Auth />;
  }

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default', overflow: 'hidden', direction: isRTL ? 'rtl' : 'ltr' }}>
      {/* Mobile Top Bar */}
      <AppBar 
        position="fixed" 
        elevation={0}
        sx={{ 
          display: { lg: 'none' }, 
          bgcolor: 'background.paper', 
          borderBottom: '1px solid', 
          borderColor: 'divider',
          zIndex: (theme) => theme.zIndex.drawer + 1
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, color: 'primary.main' }}
          >
            <i className="fas fa-bars"></i>
          </IconButton>
          <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 900, fontSize: '1.2rem' }}>
            {t('brand')}
          </Typography>
          <Box sx={{ width: 48 }} /> {/* Balancer */}
        </Toolbar>
      </AppBar>

      <Sidebar 
        user={user} 
        currentView={currentView} 
        onNavigate={navigateTo} 
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        onMobileClose={handleDrawerToggle}
      />
      
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          overflowY: 'auto', 
          p: { xs: 3, md: 6 },
          mt: { xs: 8, lg: 0 }, // Add margin top for mobile app bar
          width: { lg: `calc(100% - 320px)` }
        }}
      >
        {renderContent()}
      </Box>
    </Box>
  );
};

const ThemeWrapper: React.FC = () => {
  const { isRTL } = useI18n();
  const theme = useMemo(() => getTheme(isRTL ? 'rtl' : 'ltr'), [isRTL]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppContent />
    </ThemeProvider>
  );
};

const App: React.FC = () => {
  return (
    <I18nProvider>
      <ThemeWrapper />
    </I18nProvider>
  );
};

export default App;
