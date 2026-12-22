import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Switch,
  TextField,
  MenuItem,
  Grid,
  Button,
  Chip,
  Divider,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BlockIcon from '@mui/icons-material/Block';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

export const DAYS_LIST = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo',
  'Feriados',
];

// Generate 30-min time options (06:00 to 24:00)
export const TIME_OPTIONS = [];
for (let h = 6; h <= 24; h++) {
  const hour = h < 10 ? `0${h}` : `${h}`;
  TIME_OPTIONS.push(`${hour}:00`);
  if (h < 24) {
    TIME_OPTIONS.push(`${hour}:30`);
  }
}

export default function WeeklyScheduleEditor({ value = {}, onChange }) {
  const schedule = { ...value };

  // Ensure all 8 days exist
  DAYS_LIST.forEach((day) => {
    if (!schedule[day]) {
      schedule[day] = {
        abre: day !== 'Domingo' && day !== 'Feriados',
        desde: '08:00',
        hasta: '23:00',
      };
    }
  });

  const handleToggleDay = (day) => {
    const updated = {
      ...schedule,
      [day]: {
        ...schedule[day],
        abre: !schedule[day].abre,
      },
    };
    onChange(updated);
  };

  const handleTimeChange = (day, field, time) => {
    const updated = {
      ...schedule,
      [day]: {
        ...schedule[day],
        [field]: time,
      },
    };
    onChange(updated);
  };

  const handleCopyMondayToWeekdays = () => {
    const monday = schedule['Lunes'] || { abre: true, desde: '08:00', hasta: '23:00' };
    const updated = { ...schedule };
    ['Martes', 'Miércoles', 'Jueves', 'Viernes'].forEach((day) => {
      updated[day] = { ...monday };
    });
    onChange(updated);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          mb: 2.5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#334155' }}>
          Configuración de días y horarios de apertura
        </Typography>

        <Button
          size="small"
          variant="outlined"
          color="secondary"
          startIcon={<ContentCopyIcon fontSize="small" />}
          onClick={handleCopyMondayToWeekdays}
        >
          Copiar Lunes a toda la semana
        </Button>
      </Box>

      <Grid container spacing={2}>
        {DAYS_LIST.map((day) => {
          const item = schedule[day] || { abre: false, desde: '08:00', hasta: '23:00' };
          const isOpen = item.abre;

          return (
            <Grid item xs={12} sm={6} md={3} key={day}>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  border: isOpen ? '1.5px solid #F59E0B' : '1px solid #E2E8F0',
                  backgroundColor: isOpen ? '#FFFDF5' : '#F8FAFC',
                  transition: 'all 0.2s ease',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0F172A' }}>
                    {day}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Switch
                      size="small"
                      checked={isOpen}
                      onChange={() => handleToggleDay(day)}
                      color="primary"
                    />
                    <Chip
                      size="small"
                      label={isOpen ? 'Abierto' : 'Cerrado'}
                      color={isOpen ? 'success' : 'default'}
                      sx={{ fontSize: '0.75rem', height: 22, fontWeight: 600 }}
                    />
                  </Box>
                </Box>

                <Divider sx={{ my: 1 }} />

                {isOpen ? (
                  <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
                    <TextField
                      select
                      size="small"
                      label="Desde"
                      fullWidth
                      value={item.desde?.trim() || '08:00'}
                      onChange={(e) => handleTimeChange(day, 'desde', e.target.value)}
                    >
                      {TIME_OPTIONS.map((time) => (
                        <MenuItem key={time} value={time}>
                          {time}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      select
                      size="small"
                      label="Hasta"
                      fullWidth
                      value={item.hasta?.trim() || '23:00'}
                      onChange={(e) => handleTimeChange(day, 'hasta', e.target.value)}
                    >
                      {TIME_OPTIONS.map((time) => (
                        <MenuItem key={time} value={time}>
                          {time}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>
                ) : (
                  <Box sx={{ py: 1.5, textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: '#94A3B8', fontStyle: 'italic' }}>
                      Complejo cerrado en este día
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
