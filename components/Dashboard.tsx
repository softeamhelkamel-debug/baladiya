
import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';
import { useI18n } from '../I18nContext';

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: string; color: string }> = ({
  title, value, trend, icon, color
}) => {
  const { t, isRTL } = useI18n();
  return (
  <Card>
    <CardContent sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <Box sx={{ textAlign: isRTL ? 'right' : 'left' }}>
        <Typography variant="overline" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: isRTL ? 0 : 1.5 }}>{title}</Typography>
        <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5 }}>{value}</Typography>
        <Typography variant="caption" sx={{ display: 'block', mt: 1.5, fontWeight: 600, color: trend.startsWith('+') ? 'success.main' : 'error.main' }}>
          {trend} <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400, ml: isRTL ? 0 : 1, mr: isRTL ? 1 : 0 }}>{t('vs_last_week')}</Box>
        </Typography>
      </Box>
      <Box sx={{ 
        width: 56, height: 56, borderRadius: 3, bgcolor: color, 
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' 
      }}>
        <i className={`fas ${icon} text-xl`}></i>
      </Box>
    </CardContent>
  </Card>
)};

const Dashboard: React.FC = () => {
  const { t, isRTL } = useI18n();

  const data = [
    { name: isRTL ? 'أحد' : 'Sun', applications: 45, rejected: 5 },
    { name: isRTL ? 'اثنين' : 'Mon', applications: 52, rejected: 8 },
    { name: isRTL ? 'ثلاثاء' : 'Tue', applications: 38, rejected: 4 },
    { name: isRTL ? 'أربعاء' : 'Wed', applications: 61, rejected: 12 },
    { name: isRTL ? 'خميس' : 'Thu', applications: 25, rejected: 2 },
  ];

  const statusData = [
    { name: t('comp_compliant'), value: 55, color: '#8D1B3D' },
    { name: t('comp_revisions'), value: 25, color: '#C5A059' },
    { name: t('comp_non_compliant'), value: 20, color: '#5D1229' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 3 }}>
        <Box>
          <Typography variant="h2" sx={{ color: 'primary.main', mb: 0.5, letterSpacing: isRTL ? 0 : -1.5 }}>{isRTL ? 'دولة قطر' : 'State of Qatar'}</Typography>
          <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 800 }}>{t('portal_name')}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1, fontWeight: 500 }}>{t('portal_desc')}</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="outlined" 
            color="inherit" 
            startIcon={<i className={`fas fa-calendar-alt ${isRTL ? 'ml-2' : ''}`}></i>}
            sx={{ border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
          >
            {t('hijri_year')}
          </Button>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<i className={`fas fa-file-export ${isRTL ? 'ml-2' : ''}`}></i>}
          >
            {t('mme_export')}
          </Button>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title={t('stat_submitted')} value="2,491" trend="+18.5%" icon="fa-building" color="primary.main" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title={t('stat_validated')} value="1,842" trend="+12.2%" icon="fa-check-double" color="secondary.main" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title={t('stat_flagged')} value="156" trend="-5.4%" icon="fa-fire-extinguisher" color="grey.800" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title={t('stat_efficiency')} value="72%" trend="+24%" icon="fa-bolt" color="indigo.600" />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>{t('chart_velocity')}</Typography>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />
                    <Typography variant="overline" sx={{ fontWeight: 900, color: 'primary.main' }}>{t('chart_total')}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'error.main' }} />
                    <Typography variant="overline" sx={{ fontWeight: 900, color: 'error.main' }}>{t('chart_rejected')}</Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                      dy={10} 
                      reversed={isRTL}
                    />
                    <YAxis 
                      orientation={isRTL ? 'right' : 'left'} 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                    />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 15px 30px -5px rgba(0,0,0,0.1)', textAlign: isRTL ? 'right' : 'left'}}
                    />
                    <Bar dataKey="applications" fill="#8D1B3D" radius={[6, 6, 0, 0]} barSize={45} />
                    <Bar dataKey="rejected" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={45} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>{t('chart_distribution')}</Typography>
              <Box sx={{ flexGrow: 1, minHeight: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1 }}>
                {statusData.map((item) => (
                  <Box key={item.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, borderRadius: 2, '&:hover': { bgcolor: 'grey.50' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: item.color }} />
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>{item.name}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>{item.value}%</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
