import React, { useState, useEffect } from 'react';
import { 
  Container,
  Typography,
  TextField,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Divider
} from '@mui/material';
import { 
  Assessment,
  DateRange,
  People,
  TrendingUp
} from '@mui/icons-material';
import { fetchReporteIngresos, fetchReporteParticipantes } from '../../services/ReportsService';
import ReportTable from '../../components/ReportTable';

const Reports = () => {
    const [reporte, setReporte] = useState(null);
    const [reporteParticipantes, setReporteParticipantes] = useState(null);
    const [fechaInicio, setFechaInicio] = useState('2025-01-01');
    const [fechaFin, setFechaFin] = useState('2025-03-31');

    const fetchReporte = async () => {
        try {
            const data = await fetchReporteIngresos(fechaInicio, fechaFin);
            setReporte(data);
        } catch (error) {
            console.error('Error al obtener el reporte de ingresos:', error);
        }
    };

    const fetchReporteParticipantesData = async () => {
        try {
            const data = await fetchReporteParticipantes(fechaInicio, fechaFin);
            setReporteParticipantes(data);
        } catch (error) {
            console.error('Error al obtener el reporte de participantes:', error);
        }
    };

    useEffect(() => {
        fetchReporte();
        fetchReporteParticipantesData();
    }, [fechaInicio, fechaFin]);

    return (
        <Container maxWidth="xl" sx={{ py: 2, minHeight: '100vh' }}>
            <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                    <Paper 
                        elevation={3} 
                        sx={{ 
                            borderRadius: '12px',
                            overflow: 'hidden',
                            height: 'fit-content'
                        }}
                    >
                        <Box sx={{ 
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            p: 2
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Assessment sx={{ fontSize: 28 }} />
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                        Panel de Reportes
                                    </Typography>
                                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                        KartingRM Analytics
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper elevation={2} sx={{ p: 2, borderRadius: '12px', height: 'fit-content' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                            <DateRange color="primary" sx={{ fontSize: 20 }} />
                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                Filtros
                            </Typography>
                        </Box>
                        
                        <Grid container spacing={1.5}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Fecha Inicio"
                                    value={fechaInicio}
                                    onChange={(e) => setFechaInicio(e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                    variant="outlined"
                                    size="small"
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Fecha Fin"
                                    value={fechaFin}
                                    onChange={(e) => setFechaFin(e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                    variant="outlined"
                                    size="small"
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                                />
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card elevation={3} sx={{ borderRadius: '12px', overflow: 'hidden', height: 'fit-content' }}>
                        <CardContent sx={{ p: 0 }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg,rgb(76, 99, 175) 0%,rgb(49, 58, 138) 100%)',
                                color: 'white',
                                p: 1.5
                            }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <TrendingUp sx={{ fontSize: 20 }} />
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        Reporte de Ingresos
                                    </Typography>
                                </Box>
                            </Box>
                            
                            <Box sx={{ p: 1.5 }}>
                                {reporte ? (
                                    <ReportTable reporte={reporte} />
                                ) : (
                                    <Alert 
                                        severity="info" 
                                        sx={{ 
                                            borderRadius: '8px',
                                            '& .MuiAlert-icon': { fontSize: '18px' }
                                        }}
                                    >
                                        <Typography variant="body2">
                                            No hay datos para el rango seleccionado.
                                        </Typography>
                                    </Alert>
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card elevation={3} sx={{ borderRadius: '12px', overflow: 'hidden', height: 'fit-content' }}>
                        <CardContent sx={{ p: 0 }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg,rgb(98, 0, 255) 0%,rgb(68, 0, 255) 100%)',
                                color: 'white',
                                p: 1.5
                            }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <People sx={{ fontSize: 20 }} />
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                        Reporte de Participantes
                                    </Typography>
                                </Box>
                            </Box>
                            
                            <Box sx={{ p: 1.5 }}>
                                {reporteParticipantes ? (
                                    <ReportTable reporte={reporteParticipantes} />
                                ) : (
                                    <Alert 
                                        severity="info"
                                        sx={{ 
                                            borderRadius: '8px',
                                            '& .MuiAlert-icon': { fontSize: '18px' }
                                        }}
                                    >
                                        <Typography variant="body2">
                                            No hay datos para el rango seleccionado.
                                        </Typography>
                                    </Alert>
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Reports;