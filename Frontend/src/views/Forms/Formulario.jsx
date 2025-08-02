import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Card, 
  CardContent, 
  Grid, 
  Paper,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Dialog,
  DialogContent,
  DialogActions,
  Backdrop,
  Fade,
  CircularProgress
} from '@mui/material';
import { 
  Person, 
  Event, 
  Schedule, 
  Timer, 
  Groups, 
  CheckCircle,
  ExpandMore,
  Email,
  Home,
  Celebration
} from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import { processParticipants, confirmReserve, getUserByRut, createUser } from '../../services/ReserveService';
import './Formulario.css';

const Formulario = () => {
  const location = useLocation();
  const { dia, horaInicio, horaTermino, tipoDuracion } = location.state || {};

  const [cantidadPersonas, setCantidadPersonas] = useState(1);
  const [personas, setPersonas] = useState([{
    nombre: '',
    rut: '',
    fechaCumpleanos: '',
    email: '',
    telefono: '',
  }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false); 

  const handleCantidadChange = (e) => {
    const cantidad = parseInt(e.target.value);
    setCantidadPersonas(cantidad);

    const nuevasPersonas = Array.from({ length: cantidad }, (_, index) => ({
      nombre: personas[index]?.nombre || '',
      rut: personas[index]?.rut || '',
      fechaCumpleanos: personas[index]?.fechaCumpleanos || '',
      email: personas[index]?.email || '',
      telefono: personas[index]?.telefono || '',
    }));
    setPersonas(nuevasPersonas);
  };

  const handlePersonaChange = (index, field, value) => {
    const nuevasPersonas = [...personas];
    
    if (field === 'rut') {
      value = formatRut(value);
    }
    
    nuevasPersonas[index][field] = value;
    setPersonas(nuevasPersonas);
  };

  const formatRut = (rut) => {
    const cleanRut = rut.replace(/[^0-9kK]/g, '');
    
    if (cleanRut.length === 0) return '';
    
    if (cleanRut.length === 1) return cleanRut;
    
    const body = cleanRut.slice(0, -1);
    const dv = cleanRut.slice(-1).toLowerCase();
    
    if (body.length === 0) return dv;
    
    let formattedBody = '';
    const reversedBody = body.split('').reverse().join('');
    
    for (let i = 0; i < reversedBody.length; i++) {
      if (i > 0 && i % 3 === 0) {
        formattedBody = '.' + formattedBody;
      }
      formattedBody = reversedBody[i] + formattedBody;
    }
    
    return `${formattedBody}-${dv}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
  
    try {
      if (personas.length === 0) {
        setError('Debe ingresar al menos una persona.');
        setLoading(false);
        return;
      }
  
      const participantesConUsuarios = await processParticipants(personas);

      const reserva = {
        fecha_uso: dia,
        hora_inicio: horaInicio,
        hora_fin: horaTermino,
        vueltas_o_tiempo: tipoDuracion,
        cliente: { id: participantesConUsuarios[0].userId }, 
        cantidad_personas: cantidadPersonas,
        detalles: participantesConUsuarios.map((participante) => ({
          memberName: participante.nombre,
          rut: participante.rut,
          dateBirthday: participante.fechaCumpleanos,
          userId: participante.userId,
        })),
      };
  
      const response = await confirmReserve(reserva);
      
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Error al confirmar la reserva:', error);
      setError('Hubo un error al confirmar la reserva. Por favor, intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Paper elevation={3} sx={{ mb: 2, overflow: 'hidden', flexShrink: 0 }}>
        <Box sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          p: 1.5
        }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            Completar Datos de Reserva - KartingRM
          </Typography>
        </Box>
        
        <CardContent sx={{ py: 1.5 }}>
          <Grid container spacing={1}>
            <Grid item xs={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Event color="primary" sx={{ fontSize: 18 }} />
                <Box>
                  <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem' }}>
                    FECHA
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {dia}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Schedule color="primary" sx={{ fontSize: 18 }} />
                <Box>
                  <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem' }}>
                    HORARIO
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {horaInicio} - {horaTermino}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Timer color="primary" sx={{ fontSize: 18 }} />
                <Box>
                  <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem' }}>
                    DURACIÓN
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {tipoDuracion}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Groups color="primary" sx={{ fontSize: 18 }} />
                <Box>
                  <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.7rem' }}>
                    PERSONAS
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {cantidadPersonas}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Paper>

      <Box component="form" onSubmit={handleSubmit} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Grid container spacing={2} sx={{ flex: 1 }}>
          <Grid item xs={12} md={3}>
            <Card elevation={2} sx={{ height: 'fit-content' }}>
              <CardContent sx={{ py: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Groups color="primary" sx={{ fontSize: 20 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    Participantes
                  </Typography>
                </Box>
                <TextField
                  select
                  fullWidth
                  label="Número de personas"
                  value={cantidadPersonas}
                  onChange={handleCantidadChange}
                  SelectProps={{
                    native: true,
                  }}
                  helperText="Máximo 15"
                  variant="outlined"
                  size="small"
                >
                  {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'persona' : 'personas'}
                    </option>
                  ))}
                </TextField>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={9}>
            <Card elevation={2} sx={{ height: 'fit-content' }}>
              <CardContent sx={{ py: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Person color="primary" sx={{ fontSize: 20 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    Datos de los Participantes
                  </Typography>
                  <Chip 
                    label={`${personas.length}/${cantidadPersonas}`}
                    color="primary"
                    variant="outlined"
                    size="small"
                  />
                </Box>

                <Grid container spacing={1}>
                  {personas.map((persona, index) => (
                    <Grid item xs={12} md={personas.length > 2 ? 6 : 12} key={index}>
                      <Paper 
                        elevation={1}
                        sx={{ 
                          p: 1.5,
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px'
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                          <Person color="primary" sx={{ fontSize: 16 }} />
                          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            Participante {index + 1}
                          </Typography>
                          {index === 0 && (
                            <Chip 
                              label="Responsable" 
                              size="small" 
                              color="primary" 
                              sx={{ fontSize: '0.6rem', height: 20 }}
                            />
                          )}
                        </Box>

                        <Grid container spacing={1}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Nombre"
                              value={persona.nombre}
                              onChange={(e) => handlePersonaChange(index, 'nombre', e.target.value)}
                              required
                              variant="outlined"
                              size="small"
                              placeholder="Nombre completo"
                            />
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="RUT"
                              value={persona.rut}
                              onChange={(e) => handlePersonaChange(index, 'rut', e.target.value)}
                              required
                              variant="outlined"
                              size="small"
                              placeholder="12.345.678-9"
                            />
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <TextField
                              fullWidth
                              type="date"
                              label="F. Nacimiento"
                              value={persona.fechaCumpleanos}
                              onChange={(e) => handlePersonaChange(index, 'fechaCumpleanos', e.target.value)}
                              required
                              variant="outlined"
                              size="small"
                              InputLabelProps={{ shrink: true }}
                            />
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <TextField
                              fullWidth
                              type="email"
                              label="Email"
                              value={persona.email || ''}
                              onChange={(e) => handlePersonaChange(index, 'email', e.target.value)}
                              required
                              variant="outlined"
                              size="small"
                              placeholder="email@ejemplo.com"
                            />
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <TextField
                              fullWidth
                              label="Teléfono"
                              value={persona.telefono || ''}
                              onChange={(e) => handlePersonaChange(index, 'telefono', e.target.value)}
                              required
                              variant="outlined"
                              size="small"
                              placeholder="+56 9 1234 5678"
                            />
                          </Grid>
                        </Grid>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
              {error && (
                <Alert severity="error" onClose={() => setError('')} sx={{ width: '100%', maxWidth: 600 }}>
                  {error}
                </Alert>
              )}
              
              {success && (
                <Alert severity="success" onClose={() => setSuccess('')} sx={{ width: '100%', maxWidth: 600 }}>
                  {success}
                </Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading || personas.length === 0}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CheckCircle />}
                sx={{
                  minWidth: 200,
                  py: 1.5,
                  px: 4,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  background: loading 
                    ? 'linear-gradient(135deg, #9e9e9e 0%, #757575 100%)' 
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: loading 
                      ? 'linear-gradient(135deg, #9e9e9e 0%, #757575 100%)' 
                      : 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                  },
                  '&:disabled': {
                    color: '#ffffff',
                    opacity: 0.8
                  }
                }}
              >
                {loading ? 'Procesando Reserva...' : 'Confirmar Reserva'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Dialog
        open={showSuccessModal}
        onClose={handleCloseSuccessModal}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            textAlign: 'center',
            overflow: 'hidden'
          }
        }}
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)'
          }
        }}
      >
        <DialogContent sx={{ py: 6, px: 4 }}>
          <Box sx={{ mb: 3 }}>
            <Celebration sx={{ 
              fontSize: 80, 
              color: '#FFD700',
              filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))'
            }} />
          </Box>

          <Typography variant="h3" sx={{ 
            fontWeight: 'bold', 
            mb: 2,
            background: 'linear-gradient(45deg, #FFD700, #FFF)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            ¡Reserva Confirmada!
          </Typography>

          <Typography variant="h6" sx={{ mb: 4, opacity: 0.95 }}>
            Tu experiencia de karting ha sido reservada exitosamente
          </Typography>

          <Paper elevation={3} sx={{ 
            p: 3, 
            mb: 4,
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px'
          }}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Event sx={{ fontSize: 24 }} />
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      FECHA
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {dia}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Schedule sx={{ fontSize: 24 }} />
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      HORARIO
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {horaInicio} - {horaTermino}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Timer sx={{ fontSize: 24 }} />
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      DURACIÓN
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {tipoDuracion}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Groups sx={{ fontSize: 24 }} />
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.8 }}>
                      PARTICIPANTES
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {cantidadPersonas} persona{cantidadPersonas > 1 ? 's' : ''}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          <Box sx={{ 
            p: 2.5, 
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            mb: 3
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 1 }}>
              <Email sx={{ fontSize: 28, color: '#FFD700' }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Confirmación enviada por correo
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Hemos enviado todos los detalles de tu reserva a:{' '}
              <strong>{personas[0]?.email}</strong>
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            ¡Prepárate para una experiencia inolvidable en KartingRM!
          </Typography>
        </DialogContent>

        <DialogActions sx={{ justifyContent: 'center', pb: 4 }}>
          <Button
            onClick={handleCloseSuccessModal}
            variant="contained"
            size="large"
            startIcon={<Home />}
            sx={{
              minWidth: 200,
              py: 1.5,
              px: 4,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '30px',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Volver al Inicio
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Formulario;