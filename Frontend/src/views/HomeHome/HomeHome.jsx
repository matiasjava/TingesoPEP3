import React from 'react';
import { Box, Typography, Button, Container, Card } from '@mui/material';
import { SpeedOutlined, EmojiEventsOutlined, SecurityOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import './HomeHome.css';

const HomeHome = () => {
  const navigate = useNavigate();

  const handleReservar = () => {
    navigate('/Home');
  };

  return (
    <Box className="landing-container">
      {/* Hero Section */}
      <Box className="hero-section">
        <Container maxWidth="lg">
          <Box className="hero-content">
            {/* Contenido de texto a la izquierda */}
            <Box className="text-content">
              <Box className="logo-title-section">
                <Typography variant="h1" className="main-heading">
                  KartingRM
                </Typography>
                <Typography variant="h4" className="subtitle-heading">
                  La experiencia de karting más emocionante de Chile
                </Typography>
              </Box>

              {/* Descripción elegante */}
              <Typography variant="h6" className="description-text">
                Vive la adrenalina pura en nuestra pista profesional. 
                Tecnología de vanguardia, seguridad garantizada y diversión sin límites.
              </Typography>

              {/* Botón principal llamativo */}
              <Button
                variant="contained"
                size="large"
                onClick={handleReservar}
                className="cta-button"
                startIcon={<SpeedOutlined />}
              >
                Reservar Mi Experiencia
              </Button>
            </Box>

            {/* Imagen grande a la derecha */}
            <Box className="image-content">
              <img 
                src="src/assets/logo-kartingRM-V2.png" 
                alt="KartingRM Logo" 
                className="main-logo"
              />
            </Box>
          </Box>

          {/* Características destacadas */}
          <Box className="features-grid">
            <Card className="feature-card" elevation={3}>
              <SpeedOutlined className="feature-icon" />
              <Typography variant="h6" className="feature-title">
                Velocidad Extrema
              </Typography>
              <Typography variant="body2" className="feature-description">
                Karts de alta performance para una experiencia única
              </Typography>
            </Card>

            <Card className="feature-card" elevation={3}>
              <SecurityOutlined className="feature-icon" />
              <Typography variant="h6" className="feature-title">
                Máxima Seguridad
              </Typography>
              <Typography variant="body2" className="feature-description">
                Equipos certificados y pista con estándares internacionales
              </Typography>
            </Card>

            <Card className="feature-card" elevation={3}>
              <EmojiEventsOutlined className="feature-icon" />
              <Typography variant="h6" className="feature-title">
                Experiencia Premium
              </Typography>
              <Typography variant="body2" className="feature-description">
                Servicio de primera clase para momentos inolvidables
              </Typography>
            </Card>
          </Box>
        </Container>
      </Box>

      {/* Footer elegante */}
      <Box className="footer-section">
        <Typography variant="body2" className="footer-text">
          © 2025 KartingRM - La mejor experiencia de karting en Chile
        </Typography>
      </Box>
    </Box>
  );
};

export default HomeHome;
