import React from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  Divider,
  IconButton
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Schedule,
  Help,
  WhatsApp,
  Facebook,
  Instagram,
  Support,
  ContactPhone
} from '@mui/icons-material';

const Contact = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '100vh' }}>
      <Paper 
        elevation={3} 
        sx={{ 
          mb: 4, 
          borderRadius: '15px',
          overflow: 'hidden'
        }}
      >
        <Box sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          p: 4,
          textAlign: 'center'
        }}>
          <Support sx={{ fontSize: 48, mb: 2 }} />
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
            Contacto y Ayuda
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Estamos aquí para ayudarte - KartingRM
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card elevation={3} sx={{ borderRadius: '12px', mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <ContactPhone color="primary" sx={{ fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  Información de Contacto
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Email color="primary" sx={{ fontSize: 24 }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        Email Principal
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        info@kartingRM.cl
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Phone color="primary" sx={{ fontSize: 24 }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        Teléfono
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        +56 2 2345 6789
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <WhatsApp color="primary" sx={{ fontSize: 24 }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        WhatsApp
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        +56 9 8765 4321
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <LocationOn color="primary" sx={{ fontSize: 24 }} />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        Dirección
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Av. Karting 1234, Santiago, Chile
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Schedule color="primary" sx={{ fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Horarios de Atención
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    <strong>Lunes a Viernes:</strong> 14:00 - 22:00
                  </Typography>
                  <Typography variant="body1">
                    <strong>Sábados y Domingos:</strong> 10:00 - 22:00
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary">
                    Atención telefónica y WhatsApp disponible en horarios de funcionamiento
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card elevation={3} sx={{ borderRadius: '12px' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Help color="primary" sx={{ fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                  Preguntas Frecuentes
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  ¿Cómo hago una reserva?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Puedes hacer tu reserva a través de nuestro sistema online en la sección "Reservas" o contactándonos directamente por teléfono o WhatsApp.
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  ¿Cuál es la edad mínima para manejar?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  La edad mínima es de 12 años. Los menores de 18 años deben estar acompañados por un adulto responsable.
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  ¿Puedo cancelar mi reserva?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Sí, puedes cancelar tu reserva con al menos 24 horas de anticipación. Contáctanos para procesar la cancelación.
                </Typography>
              </Box>

              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  ¿Qué medidas de seguridad tienen?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Contamos con cascos, trajes de protección, y personal capacitado. Todas nuestras instalaciones cumplen con las normas de seguridad vigentes.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ borderRadius: '12px', mb: 3 }}>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Síguenos en Redes Sociales
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 3 }}>
                <IconButton 
                  color="primary" 
                  sx={{ 
                    backgroundColor: '#f5f5f5',
                    '&:hover': { backgroundColor: '#e0e0e0' }
                  }}
                >
                  <Facebook sx={{ fontSize: 28 }} />
                </IconButton>
                <IconButton 
                  color="primary"
                  sx={{ 
                    backgroundColor: '#f5f5f5',
                    '&:hover': { backgroundColor: '#e0e0e0' }
                  }}
                >
                  <Instagram sx={{ fontSize: 28 }} />
                </IconButton>
                <IconButton 
                  color="primary"
                  sx={{ 
                    backgroundColor: '#f5f5f5',
                    '&:hover': { backgroundColor: '#e0e0e0' }
                  }}
                >
                  <WhatsApp sx={{ fontSize: 28 }} />
                </IconButton>
              </Box>

              <Typography variant="body2" color="text.secondary">
                @KartingRM
              </Typography>
            </CardContent>
          </Card>

          <Card elevation={3} sx={{ borderRadius: '12px' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Soporte Técnico
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Email de soporte:</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  soporte@kartingRM.cl
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Horario de soporte:</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Lun - Vie: 09:00 - 18:00
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary">
                Para problemas técnicos con reservas online o la página web.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;