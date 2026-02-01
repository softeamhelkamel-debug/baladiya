
import React from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Chip, Divider, IconButton, Paper, LinearProgress } from '@mui/material';
import { ValidationReport, ValidationStatus } from '../types';
import { useI18n } from '../I18nContext';

interface ReportViewProps {
  report: ValidationReport;
  onBack: () => void;
}

const ReportView: React.FC<ReportViewProps> = ({ report, onBack }) => {
  const { t, isRTL } = useI18n();

  const getStatusStyles = (status: ValidationStatus) => {
    switch (status) {
      case ValidationStatus.ACCEPTED: return { color: 'success.main', bgcolor: 'success.light', opacity: 0.1, label: t('comp_compliant') };
      case ValidationStatus.REJECTED: return { color: 'error.main', bgcolor: 'error.light', opacity: 0.1, label: t('comp_non_compliant') };
      case ValidationStatus.NEEDS_REVISION: return { color: 'secondary.main', bgcolor: 'secondary.light', opacity: 0.1, label: t('comp_revisions') };
      default: return { color: 'text.secondary', bgcolor: 'grey.100', opacity: 1, label: status };
    }
  };

  const statusStyle = getStatusStyles(report.status);

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', pb: 10 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', gap: 4, mb: 6 }}>
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          <IconButton 
            onClick={onBack}
            sx={{ width: 56, height: 56, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}
          >
            <i className={`fas fa-chevron-${isRTL ? 'right' : 'left'} text-slate-400`}></i>
          </IconButton>
          <Box sx={{ textAlign: isRTL ? 'right' : 'left' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
               <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>{report.projectName}</Typography>
               <Chip label={t('audit_log')} size="small" sx={{ bgcolor: 'grey.800', color: 'white', fontWeight: 900, borderRadius: 1 }} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                <i className="fas fa-hashtag text-primary"></i> {report.id}
              </Typography>
              <Divider orientation="vertical" flexItem sx={{ height: 12, my: 'auto' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                <i className="far fa-calendar-check text-secondary"></i> {t('verified_on')} {new Date(report.date).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" color="inherit" sx={{ bgcolor: 'background.paper' }} startIcon={<i className={`fas fa-print ${isRTL ? 'ml-2' : ''}`}></i>}>{t('print')}</Button>
          <Button variant="contained" startIcon={<i className={`fas fa-file-pdf ${isRTL ? 'ml-2' : ''}`}></i>}>{t('official_report')}</Button>
        </Box>
      </Box>

      {/* Fix: Replaced individual breakpoint props with 'size' for MUI v6 Grid compatibility */}
      <Grid container spacing={5}>
        <Grid size={{ xs: 12, lg: 8 }} sx={{ order: isRTL ? 2 : 1 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {/* Summary */}
            <Card sx={{ p: 5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                <Box sx={{ width: 4, height: 32, bgcolor: 'primary.main', borderRadius: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 900, textAlign: isRTL ? 'right' : 'left' }}>{t('summary_title')}</Typography>
              </Box>
              <Typography variant="body1" sx={{ color: 'text.primary', fontSize: '1.1rem', lineHeight: 1.7, fontWeight: 500, textAlign: isRTL ? 'right' : 'left' }}>
                {report.summary}
              </Typography>
              <Box sx={{ mt: 5, pt: 5, borderTop: '1px solid', borderColor: 'grey.100', textAlign: isRTL ? 'right' : 'left' }}>
                <Typography variant="overline" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: isRTL ? 0 : 2, mb: 2, display: 'block' }}>{t('norms_checked')}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: isRTL ? 'flex-end' : 'flex-start' }}>
                  {report.normsChecked.map((norm, i) => (
                    <Chip 
                      key={i} 
                      label={norm} 
                      icon={<i className={`fas fa-certificate opacity-50 ${isRTL ? 'ml-2' : ''}`}></i>}
                      sx={{ bgcolor: 'background.default', color: 'primary.main', fontWeight: 700, borderRadius: 2, px: 1 }}
                    />
                  ))}
                </Box>
              </Box>
            </Card>

            {/* Violations */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 900, mb: 3, display: 'flex', alignItems: 'center', gap: 2, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                {t('discrepancies')}
                <Chip label={`${report.violations.length} ${t('flags')}`} color="error" size="small" sx={{ fontWeight: 900 }} />
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {report.violations.map((v, i) => (
                  <Card key={i} sx={{ borderLeft: isRTL ? 'none' : '6px solid', borderRight: isRTL ? '6px solid' : 'none', borderColor: v.severity === 'Critical' ? 'error.main' : v.severity === 'Major' ? 'secondary.main' : 'grey.400' }}>
                    <CardContent sx={{ p: 4, textAlign: isRTL ? 'right' : 'left' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                        <Box>
                          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 900, mb: 0.5, display: 'block' }}>{v.category}</Typography>
                          <Typography variant="h6" sx={{ fontWeight: 800 }}>{v.code}</Typography>
                        </Box>
                        <Chip 
                          label={`${v.severity} ${t('priority')}`} 
                          size="small" 
                          sx={{ 
                            fontWeight: 900, 
                            bgcolor: v.severity === 'Critical' ? 'error.light' : v.severity === 'Major' ? 'rgba(141, 27, 61, 0.1)' : 'grey.100',
                            color: v.severity === 'Critical' ? 'error.main' : v.severity === 'Major' ? 'primary.main' : 'text.secondary'
                          }} 
                        />
                      </Box>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mb: 3, lineHeight: 1.6 }}>{v.description}</Typography>
                      <Box sx={{ p: 2.5, bgcolor: 'background.default', borderRadius: 4, display: 'flex', gap: 2, border: '1px solid', borderColor: 'rgba(197, 160, 89, 0.1)', flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                        <Box sx={{ width: 40, height: 40, bgcolor: 'white', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 1, flexShrink: 0 }}>
                          <i className="fas fa-magic text-secondary"></i>
                        </Box>
                        <Box>
                          <Typography variant="overline" sx={{ fontWeight: 900, color: 'text.primary', display: 'block', mb: 0.5 }}>{t('recommendation')}</Typography>
                          <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>{v.suggestion}</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* Fix: Replaced individual breakpoint props with 'size' for MUI v6 Grid compatibility */}
        <Grid size={{ xs: 12, lg: 4 }} sx={{ order: isRTL ? 1 : 2 }}>
          <Box sx={{ position: 'sticky', top: 32 }}>
            <Card sx={{ overflow: 'hidden' }}>
              <Box sx={{ p: 4, textAlign: 'center' }} className="qatar-gradient">
                <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 900, letterSpacing: isRTL ? 0 : 2 }}>{t('sub_brand')}</Typography>
                <Typography variant="h5" sx={{ color: 'white', fontWeight: 900 }}>{t('audit_verdict')}</Typography>
              </Box>
              <CardContent sx={{ p: 5 }}>
                <Box sx={{ 
                  p: 4, borderRadius: 6, border: '2px solid', borderColor: statusStyle.color,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, mb: 5
                }}>
                  <Box sx={{ width: 80, height: 80, borderRadius: 3, bgcolor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 3, color: statusStyle.color }}>
                    <i className={`fas ${report.status === ValidationStatus.ACCEPTED ? 'fa-check-circle' : 'fa-exclamation-circle'} text-4xl`}></i>
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 900, color: statusStyle.color }}>{statusStyle.label}</Typography>
                </Box>

                <Box sx={{ mb: 6, textAlign: isRTL ? 'right' : 'left' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 1.5, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                    <Typography variant="overline" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: isRTL ? 0 : 1.5 }}>{t('compliance_score')}</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: report.score > 80 ? 'success.main' : report.score > 60 ? 'secondary.main' : 'error.main' }}>
                      {report.score}<Box component="span" sx={{ fontSize: '0.6em', ml: 0.5 }}>%</Box>
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={report.score} 
                    sx={{ 
                      height: 12, borderRadius: 6, bgcolor: 'grey.100',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: report.score > 80 ? 'success.main' : report.score > 60 ? 'secondary.main' : 'error.main',
                        borderRadius: 6
                      }
                    }} 
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button 
                    fullWidth 
                    variant="contained" 
                    size="large"
                    startIcon={<i className={`fas fa-paper-plane ${isRTL ? 'ml-2' : ''}`}></i>}
                    sx={{ py: 2, fontWeight: 900 }}
                  >
                    {t('submit_to_mme')}
                  </Button>
                  <Button fullWidth variant="outlined" size="large" sx={{ py: 2, fontWeight: 800 }}>{t('request_revision')}</Button>
                </Box>
                
                <Typography variant="caption" sx={{ display: 'block', mt: 4, textAlign: 'center', color: 'text.secondary', fontWeight: 900, letterSpacing: isRTL ? 0 : 2 }}>
                  {t('engine_version')}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportView;
