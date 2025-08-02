import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip
} from '@mui/material';

const ReportTable = ({ reporte }) => {
    const categorias = Object.keys(reporte).filter((key) => key !== 'TOTAL');
    const meses = Object.keys(reporte['TOTAL']).filter((key) => key !== 'TOTAL');

    return (
        <TableContainer 
          component={Paper} 
          elevation={2}
          sx={{ 
            borderRadius: '8px',
            overflow: 'hidden',
            mb: 2
          }}
        >
          <Table sx={{ minWidth: 650 }} size="small">
            <TableHead>
              <TableRow sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              }}>
                <TableCell sx={{ 
                  color: 'white', 
                  fontWeight: 'bold',
                  fontSize: '0.875rem',
                  py: 1
                }}>
                  Categoría
                </TableCell>
                {meses.map((mes) => (
                  <TableCell 
                    key={mes} 
                    align="center"
                    sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      fontSize: '0.875rem',
                      py: 1
                    }}
                  >
                    {mes}
                  </TableCell>
                ))}
                <TableCell 
                  align="center"
                  sx={{ 
                    color: 'white', 
                    fontWeight: 'bold',
                    fontSize: '0.875rem',
                    py: 1
                  }}
                >
                  Total
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categorias.map((categoria, index) => (
                <TableRow 
                  key={categoria}
                  sx={{ 
                    '&:nth-of-type(odd)': { 
                      backgroundColor: '#f8f9fa' 
                    },
                    '&:hover': { 
                      backgroundColor: '#e3f2fd',
                      transition: 'background-color 0.2s ease'
                    }
                  }}
                >
                  <TableCell sx={{ 
                    fontWeight: 'medium',
                    fontSize: '0.8rem',
                    py: 0.8
                  }}>
                    <Chip 
                      label={categoria}
                      variant="outlined"
                      color="primary"
                      size="small"
                      sx={{ fontSize: '0.7rem', height: 24 }}
                    />
                  </TableCell>
                  {meses.map((mes) => (
                    <TableCell 
                      key={mes} 
                      align="center"
                      sx={{ fontSize: '0.8rem', py: 0.8 }}
                    >
                      {reporte[categoria][mes].toLocaleString('es-CL')}
                    </TableCell>
                  ))}
                  <TableCell 
                    align="center"
                    sx={{ 
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      color: '#1976d2',
                      py: 0.8
                    }}
                  >
                    {reporte[categoria]['TOTAL'].toLocaleString('es-CL')}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow sx={{ 
                backgroundColor: '#e8eaf6',
                '&:hover': { 
                  backgroundColor: '#c5cae9 !important'
                }
              }}>
                <TableCell sx={{ 
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                  color: '#3f51b5',
                  py: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    Total General
                  </Typography>
                </TableCell>
                {meses.map((mes) => (
                  <TableCell 
                    key={mes} 
                    align="center"
                    sx={{ 
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      color: '#3f51b5',
                      py: 1
                    }}
                  >
                    {reporte['TOTAL'][mes].toLocaleString('es-CL')}
                  </TableCell>
                ))}
                <TableCell 
                  align="center"
                  sx={{ 
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    color: '#d32f2f',
                    backgroundColor: '#fff3e0',
                    py: 1
                  }}
                >
                  {reporte['TOTAL']['TOTAL'].toLocaleString('es-CL')}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
    );
};

export default ReportTable;