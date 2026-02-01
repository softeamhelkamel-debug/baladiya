
import React, { useState, useRef } from 'react';
import { Box, Typography, TextField, Button, Grid, Card, List, ListItem, ListItemIcon, ListItemText, Alert, CircularProgress, Chip, Fade } from '@mui/material';
import { runYoloVisionScan, analyzeComplianceWithDetections } from '../services/geminiService';
import { ValidationReport, Detection } from '../types';
import { useI18n } from '../I18nContext';

const VisionOverlay: React.FC<{ detections: Detection[]; show: boolean }> = ({ detections, show }) => {
  if (!show) return null;
  return (
    <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 20 }}>
      {detections.map((d, i) => (
        <Fade in={show} timeout={500 + (i * 100)} key={i}>
          <Box 
            sx={{
              position: 'absolute',
              left: `${d.box[0]}px`,
              top: `${d.box[1]}px`,
              width: `${d.box[2]}px`,
              height: `${d.box[3]}px`,
              border: '2px solid',
              borderColor: d.label.includes('Fire') ? 'error.main' : 'secondary.main',
              bgcolor: 'rgba(197, 160, 89, 0.05)',
              display: 'flex',
              alignItems: 'flex-start'
            }}
          >
            <Box sx={{ 
              bgcolor: d.label.includes('Fire') ? 'error.main' : 'secondary.main', 
              color: 'white', 
              px: 0.8, 
              py: 0.2,
              fontWeight: 900, 
              fontSize: '9px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              borderRadius: '0 0 4px 0'
            }}>
              {d.label} {Math.round(d.confidence * 100)}%
            </Box>
          </Box>
        </Fade>
      ))}
    </Box>
  );
};

const PlanAnalyzer: React.FC<{ onAnalysisComplete: (report: ValidationReport) => void }> = ({ onAnalysisComplete }) => {
  const { t, isRTL } = useI18n();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState<'IDLE' | 'YOLO_SCAN' | 'GEMINI_AUDIT'>('IDLE');
  const [projectName, setProjectName] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        setDetections([]); // Reset detections for new file
      };
      reader.readAsDataURL(file);
    }
  };

  const startFullAnalysis = async () => {
    if (!previewUrl || !projectName) {
      setError(t('error_mandatory'));
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const base64Data = previewUrl.split(',')[1];
      
      // Stage 1: YOLO Computer Vision
      setCurrentStep('YOLO_SCAN');
      const visionResults = await runYoloVisionScan(base64Data);
      setDetections(visionResults);
      
      // Short delay for visual feedback
      await new Promise(r => setTimeout(r, 1000));
      
      // Stage 2: Gemini Compliance Logic
      setCurrentStep('GEMINI_AUDIT');
      const finalReport = await analyzeComplianceWithDetections(base64Data, projectName, visionResults);
      
      onAnalysisComplete(finalReport);
    } catch (err) {
      setError("AI Engine Error: Regulatory reasoning failed. Please check connectivity.");
    } finally {
      setIsAnalyzing(false);
      setCurrentStep('IDLE');
    }
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      <Card sx={{ overflow: 'hidden', position: 'relative', boxShadow: '0 40px 80px rgba(0,0,0,0.1)' }}>
        {isAnalyzing && <Box className="scan-line" sx={{ animationDuration: currentStep === 'YOLO_SCAN' ? '1.5s' : '3s' }} />}
        
        <Box sx={{ p: 4, color: 'white' }} className="qatar-gradient">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>{t('audit_portal')}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Chip 
                  label={isAnalyzing ? (currentStep === 'YOLO_SCAN' ? 'VISION LAYER' : 'REASONING LAYER') : 'SYSTEM READY'} 
                  size="small" 
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 900, borderRadius: 1 }} 
                />
                <Typography variant="body2" sx={{ opacity: 0.8, fontWeight: 600 }}>
                  {isAnalyzing ? (currentStep === 'YOLO_SCAN' ? 'YOLO v8 Object Detection in Progress...' : 'Gemini Regulatory Analysis...') : t('audit_engine')}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ width: 64, height: 64, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
              {isAnalyzing ? <CircularProgress size={32} color="inherit" thickness={5} /> : <i className="fas fa-microchip text-3xl"></i>}
            </Box>
          </Box>
        </Box>

        <Grid container spacing={0}>
          {/* Fix: Replaced 'item' and individual breakpoint props with 'size' */}
          <Grid size={{ xs: 12, lg: 8 }} sx={{ p: 4, borderRight: isRTL ? 'none' : '1px solid', borderLeft: isRTL ? '1px solid' : 'none', borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField 
                  fullWidth
                  variant="filled"
                  label={t('project_id')}
                  placeholder={t('project_placeholder')}
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  disabled={isAnalyzing}
                />
                <Button 
                  variant="outlined" 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isAnalyzing}
                  sx={{ height: 56, minWidth: 140, borderRadius: 3 }}
                >
                  {previewUrl ? 'Change Plan' : 'Upload Plan'}
                </Button>
              </Box>

              <Box 
                sx={{ 
                  position: 'relative',
                  bgcolor: 'black',
                  borderRadius: 5,
                  p: 0,
                  textAlign: 'center',
                  minHeight: 500,
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)',
                  border: '1px solid',
                  borderColor: 'divider'
                }}
              >
                {previewUrl ? (
                  <Box sx={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}>
                    <Box 
                      component="img" 
                      src={previewUrl} 
                      sx={{ 
                        maxWidth: '100%', 
                        maxHeight: 600, 
                        opacity: isAnalyzing ? 0.7 : 1,
                        filter: isAnalyzing && currentStep === 'YOLO_SCAN' ? 'grayscale(0.5)' : 'none',
                        transition: 'all 0.5s ease'
                      }} 
                    />
                    <VisionOverlay detections={detections} show={detections.length > 0} />
                  </Box>
                ) : (
                  <Box sx={{ color: 'rgba(255,255,255,0.3)', p: 6, textAlign: 'center' }} onClick={() => fileInputRef.current?.click()}>
                    <i className="fas fa-file-upload text-6xl mb-4"></i>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{t('upload_title')}</Typography>
                    <Typography variant="caption">{t('upload_subtitle')}</Typography>
                  </Box>
                )}
                <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden accept="image/*" />
              </Box>

              {error && <Alert severity="error" sx={{ borderRadius: 3 }}>{error}</Alert>}
            </Box>
          </Grid>

          {/* Fix: Replaced 'item' and individual breakpoint props with 'size' */}
          <Grid size={{ xs: 12, lg: 4 }} sx={{ p: 4, bgcolor: 'grey.50' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="overline" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: 2, mb: 2, display: 'block' }}>
                {detections.length > 0 ? 'COMPUTER VISION ASSETS' : 'ANALYSIS LOGIC'}
              </Typography>
              
              <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 4 }}>
                {detections.length > 0 ? (
                  <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {detections.map((d, i) => (
                      <ListItem key={i} sx={{ bgcolor: 'white', borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 1 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <i className={`fas ${d.label.includes('Fire') ? 'fa-fire-extinguisher text-error' : 'fa-check-circle text-success'}`}></i>
                        </ListItemIcon>
                        <ListItemText 
                          primary={d.label} 
                          secondary={`Confidence: ${Math.round(d.confidence * 100)}%`} 
                          primaryTypographyProps={{ fontWeight: 800, fontSize: '0.9rem' }}
                          secondaryTypographyProps={{ fontSize: '0.75rem', fontWeight: 600 }}
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      { icon: 'fa-vector-square', title: 'YOLO Instance Scanning', desc: 'Neural network segments structural nodes and safety markers.' },
                      { icon: 'fa-balance-scale', title: 'QCS Regulatory Check', desc: 'Validates against Qatar Construction Specifications 2014.' },
                      { icon: 'fa-shield-heart', title: 'QCD Fire Safety', desc: 'Audits travel distances and fire exit accessibility.' }
                    ].map((step, idx) => (
                      <Box key={idx} sx={{ p: 2, bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                          <i className={`fas ${step.icon} text-primary`}></i>
                          <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>{step.title}</Typography>
                        </Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>{step.desc}</Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>

              <Button 
                fullWidth 
                size="large"
                variant="contained"
                disabled={isAnalyzing || !previewUrl || !projectName}
                onClick={startFullAnalysis}
                sx={{ 
                  py: 2.5, 
                  borderRadius: 4, 
                  fontWeight: 900, 
                  fontSize: '1rem',
                  boxShadow: '0 10px 20px rgba(141, 27, 61, 0.2)'
                }}
              >
                {isAnalyzing ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <CircularProgress size={20} color="inherit" />
                    {currentStep === 'YOLO_SCAN' ? 'SCANNING VISION...' : 'REASONING NORMS...'}
                  </Box>
                ) : t('start_audit')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
};

export default PlanAnalyzer;
