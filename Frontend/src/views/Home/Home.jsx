import React, { useState, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  MenuItem, 
  Typography, 
  Alert,
  Stepper,
  Step,
  StepButton,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Snackbar
} from '@mui/material';
import { 
  AccessTime, 
  EventAvailable, 
  Speed, 
  CheckCircle, 
  CalendarToday,
  Timer,
  Schedule,
  CheckCircleOutline,
  Close,
  Flag,
  AccessAlarm
} from '@mui/icons-material';
import CalendarHome from '../../components/CalendarHome';
import TablePrices from '../../components/TablePrices';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import dayjs from 'dayjs';
import { getReservas } from '../../services/CalendarHomeService'; 

const Home = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [availableTimes, setAvailableTimes] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState('');
  const [timeRange, setTimeRange] = useState('');
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const navigate = useNavigate();

  const changeStep = (targetStep) => {
    setTransitioning(true);
    setTimeout(() => {
      setActiveStep(targetStep);
      setTransitioning(false);
    }, 800);
  };
  
  const steps = ['Seleccionar Fecha', 'Elegir Duración', 'Escoger Horario', 'Confirmar'];

  
  const durationSectionRef = React.useRef(null);
  const timeSectionRef = React.useRef(null);
  const confirmationSectionRef = React.useRef(null);

  const handleContinue = () => {
    if (!selectedDate || !selectedTime || !selectedDuration) {
      setError('Por favor complete todos los campos antes de continuar');
      return;
    }

    setLoading(true);
    
    const tipoDuracion =
      selectedDuration === "30"
        ? "10 vueltas"
        : selectedDuration === "35"
        ? "15 vueltas"
        : "20 vueltas";

    setTimeout(() => {
      setLoading(false);
      setSuccessMessage('¡Reserva validada! Redirigiendo...');
      
      setTimeout(() => {
        navigate('/formulario', {
          state: {
            dia: selectedDate.format('YYYY-MM-DD'),
            horaInicio: selectedTime,
            horaTermino: timeRange.split('-')[1],
            tipoDuracion,
          },
        });
      }, 1000);
    }, 1500);
  };

const calculateAvailableTimes = () => {
  if (!selectedDate || !selectedDuration) return;

  const isWeekend = [0, 6].includes(selectedDate.day());
  const startHour = isWeekend ? 10 : 14;
  const endHour = 22;

  const durationMinutes = parseInt(selectedDuration);

  const reservasDelDia = Array.isArray(reservas)
    ? reservas.filter((reserva) =>
        dayjs(reserva.fecha_reserva).isSame(selectedDate, 'day')
      )
    : [];

  const horariosConDisponibilidad = [];
  let currentTime = dayjs(selectedDate).hour(startHour).minute(0);

  while (
    currentTime.hour() < endHour ||
    (currentTime.hour() === endHour && currentTime.minute() === 0)
  ) {
    const time = currentTime.format('HH:mm');
    const endTime = currentTime.add(durationMinutes, 'minute');

    if (
      endTime.hour() > endHour ||
      (endTime.hour() === endHour && endTime.minute() > 0)
    ) {
      break;
    }

    const esInvalido = reservasDelDia.some((reserva) => {
      const reservaInicio = dayjs(
        `${reserva.fecha_reserva}T${reserva.hora_inicio}`,
        'YYYY-MM-DDTHH:mm'
      );
      const reservaFin = dayjs(
        `${reserva.fecha_reserva}T${reserva.hora_fin}`,
        'YYYY-MM-DDTHH:mm'
      );
      return (
        (currentTime.isAfter(reservaInicio) || currentTime.isSame(reservaInicio)) &&
        currentTime.isBefore(reservaFin) ||
        (endTime.isAfter(reservaInicio) && endTime.isBefore(reservaFin)) ||
        (currentTime.isBefore(reservaInicio) && endTime.isAfter(reservaFin))
      );
    });

    horariosConDisponibilidad.push({ time, disponible: !esInvalido });
    currentTime = currentTime.add(durationMinutes, 'minute');
  }

  setAvailableTimes(horariosConDisponibilidad);
};

  useEffect(() => {
    const fetchReservas = async () => {
      try {
        setLoading(true);
        const reservasData = await getReservas(); 
        setReservas(reservasData);
        setError('');
      } catch (error) {
        console.error('Error al obtener las reservas:', error);
        setError('Error al cargar las reservas. Por favor, intente nuevamente.');
      } finally {
        setLoading(false);
      }
    };

    fetchReservas();
  }, []);

  useEffect(() => {
    calculateAvailableTimes();
  }, [selectedDate, selectedDuration, reservas]);

  useEffect(() => {
    if (selectedTime && selectedDuration) {
      const endTime = dayjs(selectedTime, 'HH:mm')
        .add(parseInt(selectedDuration), 'minute')
        .format('HH:mm');
      setTimeRange(`${selectedTime}-${endTime}`);
    }
  }, [selectedTime, selectedDuration]);

  useEffect(() => {
    if (selectedDate && selectedDuration && selectedTime) {
      setActiveStep(3);
    } else if (selectedDate && selectedDuration) {
      setActiveStep(2);
    } else if (selectedDate) {
      setActiveStep(1);
    } else {
      setActiveStep(0);
    }
  }, [selectedDate, selectedDuration, selectedTime]);

  const scrollToSection = (ref) => {
    if (ref.current) {
      const offset = window.innerHeight * 0.1; 
      const elementTop = ref.current.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementTop - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (selectedDate && durationSectionRef.current) {
      setTimeout(() => {
        scrollToSection(durationSectionRef);
      }, 400);
    }
  }, [selectedDate]);

  useEffect(() => {
    if (selectedDuration && timeSectionRef.current) {
      setTimeout(() => {
        scrollToSection(timeSectionRef);
      }, 400);
    }
  }, [selectedDuration]);

  useEffect(() => {
    if (selectedTime && confirmationSectionRef.current) {
      setTimeout(() => {
        scrollToSection(confirmationSectionRef);
      }, 400);
    }
  }, [selectedTime]);

  return (
    <Box className="home-container" sx={{ display: 'flex', flexDirection: 'row', gap: 3, padding: 2 }}>
      <Box sx={{ flex: 2, minWidth: 0 }}>
      
      <Box className="header-section">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          
          <Box>
            <Typography variant="h3" className="main-title">
              KartingRM - Reserva tu Experiencia
            </Typography>
            <Typography variant="h6" className="subtitle">
              La mejor pista de karting en Chile te espera
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className="stepper-container" sx={{ position: 'relative' }}>
        {transitioning && (
          <Box className="stepper-overlay">
            <CircularProgress size={30} />
          </Box>
        )}
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepButton
                disabled={transitioning || index > activeStep}
                onClick={() => !transitioning && index < activeStep && changeStep(index)}
              >
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>
      </Box>

      {error && (
        <Alert 
          severity="error" 
          onClose={() => setError('')}
          className="alert-message"
        >
          {error}
        </Alert>
      )}

      <Box className="main-content" sx={{ position: 'relative' }}>
        {transitioning && (
          <Box className="transition-overlay">
            <CircularProgress size={60} />
          </Box>
        )}
        {activeStep === 0 && (
          <Card className="calendar-card" elevation={3}>
            <CardContent>
              <Box className="section-header">
                <EventAvailable className="section-icon" />
                <Typography variant="h5" className="section-title" color='black'>
                  Paso 1: Selecciona una fecha
                </Typography>
              </Box>
              <Typography variant="body2" className="section-description">
                Escoge el día que quieres vivir la experiencia de karting
              </Typography>
              <CalendarHome
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                setAvailableTimes={setAvailableTimes}
              />
              {selectedDate && (
                <Alert severity="info" className="date-confirmation">
                  Fecha seleccionada: {selectedDate.format('DD/MM/YYYY')}
                </Alert>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  disabled={!selectedDate}
                  onClick={() => changeStep(1)}
                  className="continue-button"
                >
                  Siguiente
                </Button>
              </Box>
            </CardContent>
          </Card>
        )}
        {activeStep === 1 && (
          <Card className="duration-card" elevation={3} ref={durationSectionRef}>
            <CardContent>
              <Box className="section-header">
                <Speed className="section-icon" />
                <Typography variant="h5" className="section-title">
                  Paso 2: Selecciona la duración
                </Typography>
              </Box>
              <Typography variant="body2" className="section-description">
                Elige cuánto tiempo quieres disfrutar en la pista
              </Typography>
              
              <TextField
                select
                label="Duración de la reserva"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                fullWidth
                variant="outlined"
                className="duration-select"
                
              >
                <MenuItem value="30">10 vueltas o máx 10 min (30 min total)</MenuItem>
                <MenuItem value="35">15 vueltas o máx 15 min (35 min total)</MenuItem>
                <MenuItem value="40">20 vueltas o máx 20 min (40 min total)</MenuItem>
              </TextField>

              {selectedDuration && (
                <Alert severity="success" className="duration-confirmation">
                  Duración seleccionada: {selectedDuration === '30' ? '10 vueltas (30 min)' : selectedDuration === '35' ? '15 vueltas (35 min)' : '20 vueltas (40 min)'}
                </Alert>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => changeStep(0)}
                  className="back-button"
                >
                  Volver
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  disabled={!selectedDuration}
                  onClick={() => changeStep(2)}
                  className="continue-button"
                >
                  Siguiente
                </Button>
              </Box>
            </CardContent>
          </Card>
        )}
        {activeStep === 2 && (
          <Card className="time-card" elevation={3} ref={timeSectionRef}>
            <CardContent>
              <Box className="section-header">
                <AccessTime className="section-icon" />
                <Typography variant="h5" className="section-title">
                  Paso 3: Selecciona un horario
                </Typography>
              </Box>
              <Typography variant="body2" className="section-description">
                Horarios disponibles para el {selectedDate.format('DD/MM/YYYY')}
              </Typography>

              {loading ? (
                <Box className="loading-container">
                  <CircularProgress />
                  <Typography>Cargando horarios disponibles...</Typography>
                </Box>
              ) : (
                <TextField
                  select
                  label="Horario disponible"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  fullWidth
                  variant="outlined"
                  className="time-select"
                  helperText={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CheckCircleOutline sx={{ color: 'green', fontSize: 14 }} />
                        <Typography variant="caption">
                          {availableTimes.filter(t => t.disponible).length} disponibles
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Close sx={{ color: 'red', fontSize: 14 }} />
                        <Typography variant="caption">
                          {availableTimes.filter(t => !t.disponible).length} ocupados
                        </Typography>
                      </Box>
                    </Box>
                  }
                >
                  {availableTimes.map(({ time, disponible }) => (
                    <MenuItem key={time} value={time} disabled={!disponible}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%' }}>
                        {disponible ? (
                          <CheckCircleOutline sx={{ color: 'green', fontSize: 18 }} />
                        ) : (
                          <Close sx={{ color: 'red', fontSize: 18 }} />
                        )}
                        <Typography sx={{ flex: 1 }}>
                          {time}
                        </Typography>
                        <Chip 
                          label={disponible ? 'Disponible' : 'Ocupado'}
                          size="small"
                          color={disponible ? 'success' : 'error'}
                          variant="outlined"
                        />
                      </Box>
                    </MenuItem>
                  ))}
                </TextField>
              )}

              {selectedTime && (
                <Alert severity="success" className="time-confirmation">
                  Horario seleccionado: {timeRange}
                </Alert>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => changeStep(1)}
                  className="back-button"
                  disabled={transitioning}
                >
                  Volver
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  disabled={!selectedTime || transitioning}
                  onClick={() => changeStep(3)}
                  className="continue-button"
                >
                  Siguiente
                </Button>
              </Box>
            </CardContent>
          </Card>
        )}
        {activeStep === 3 && (
          <Card className="confirmation-card" elevation={4} ref={confirmationSectionRef}>
            <CardContent>
              <Typography variant="h5" className="section-title">
                Paso 4: Confirma tu reserva
              </Typography>
              
              <Box className="reservation-summary">
                <Typography variant="h6" className="summary-title">
                  Resumen de tu reserva:
                </Typography>
                <Box className="summary-details">
                  <Typography><strong>Fecha:</strong> {selectedDate.format('DD/MM/YYYY')}</Typography>
                  <Typography><strong>Horario:</strong> {timeRange}</Typography>
                  <Typography><strong>Duración:</strong> {selectedDuration === '30' ? '10 vueltas' : selectedDuration === '35' ? '15 vueltas' : '20 vueltas'}</Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                color="primary"
                onClick={handleContinue}
                className="continue-button"
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <CheckCircle />}
              >
                {loading ? 'Validando reserva...' : 'Confirmar'}
              </Button>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => changeStep(2)}
                  className="back-button"
                  disabled={transitioning}
                >
                  Volver
                </Button>
              </Box>

              <Typography variant="caption" className="help-text">
                En el siguiente paso completarás tus datos personales
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>
      
      </Box>

      <Box
        className="summary-container"
        sx={{
          flex: 1,
          maxWidth: '380px',
          minWidth: '320px',
          minHeight: '600px',
          padding: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '16px',
          color: 'white',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
          position: 'sticky',
          top: '20px',
          height: 'fit-content',
          alignSelf: 'flex-start',
        }}
      >
        <Typography variant="h5" sx={{ 
          marginBottom: 3, 
          fontWeight: 'bold',
          textAlign: 'center',
          borderBottom: '2px solid rgba(255,255,255,0.3)',
          paddingBottom: 2
        }}>
          Resumen de Reserva
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card sx={{ 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <CardContent sx={{ padding: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarToday sx={{ fontSize: 16 }} />
                  FECHA SELECCIONADA
                </Box>
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                {selectedDate ? selectedDate.format('DD/MM/YYYY') : 'Por seleccionar'}
              </Typography>
              {selectedDate && (
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', mt: 0.5 }}>
                  {selectedDate.format('dddd, DD [de] MMMM')}
                </Typography>
              )}
            </CardContent>
          </Card>

          <Card sx={{ 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <CardContent sx={{ padding: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Timer sx={{ fontSize: 16 }} />
                  DURACIÓN DE EXPERIENCIA
                </Box>
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                {selectedDuration ? 
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Flag sx={{ fontSize: 20 }} />
                    {selectedDuration === '30' ? '10 vueltas (30 min)' : 
                     selectedDuration === '35' ? '15 vueltas (35 min)' : 
                     '20 vueltas (40 min)'}
                  </Box> : 
                  'Por seleccionar'}
              </Typography>
              
            </CardContent>
          </Card>

          <Card sx={{ 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <CardContent sx={{ padding: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Schedule sx={{ fontSize: 16 }} />
                  HORARIO RESERVADO
                </Box>
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                {selectedTime ? 
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessAlarm sx={{ fontSize: 20 }} />
                    {timeRange}
                  </Box> : 
                  'Por seleccionar'}
              </Typography>
              
            </CardContent>
          </Card>

          {selectedDate && selectedDuration && selectedTime && (
            <Box sx={{ 
              mt: 2, 
              p: 2, 
              backgroundColor: 'rgba(255,255,255,0.15)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircle sx={{ fontSize: 20 }} />
                  Todo listo para continuar
                </Box>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                Haz clic en "Confirmar" para proceder con tus datos personales y completar la reserva.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage('')}
      >
        <Alert severity="success" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Home;