import { Box, Button, Chip, Divider, Grid, MenuItem, Paper, Switch, TextField, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import type { DaySchedule, Weekday } from 'api';
import { DAY_NAMES, WEEKDAYS } from 'constants/days';

export type Schedules = Record<Weekday, DaySchedule>;

export const defaultSchedules = (saved: Partial<Schedules> = {}): Schedules =>
  Object.fromEntries(
    WEEKDAYS.map((day) => [day, saved[day] ?? { open: day !== 'SUNDAY', from: '08:00', to: '23:00' }]),
  ) as Schedules;

const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);

export default function WeeklyScheduleEditor({ value, onChange }: { value: Schedules; onChange: (value: Schedules) => void }) {
  const update = (day: Weekday, change: Partial<DaySchedule>) => onChange({ ...value, [day]: { ...value[day], ...change } });
  const copyMonday = () =>
    onChange({ ...value, ...Object.fromEntries(['TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'].map((d) => [d, { ...value.MONDAY }])) });

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Configuración de días y horarios de apertura
        </Typography>
        <Button size="small" variant="outlined" color="secondary" startIcon={<ContentCopyIcon fontSize="small" />} onClick={copyMonday}>
          Copiar Lunes de martes a viernes
        </Button>
      </Box>
      <Grid container spacing={2}>
        {WEEKDAYS.map((day) => {
          const item = value[day];
          return (
            <Grid item xs={12} sm={6} md={3} key={day}>
              <Paper elevation={0} sx={{ p: 2, border: '1px solid #E2E8F0', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {DAY_NAMES[day]}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Switch size="small" checked={item.open} onChange={() => update(day, { open: !item.open })} inputProps={{ 'aria-label': `Abre ${DAY_NAMES[day]}` }} />
                    <Chip size="small" label={item.open ? 'Abierto' : 'Cerrado'} color={item.open ? 'success' : 'default'} />
                  </Box>
                </Box>
                <Divider sx={{ my: 1 }} />
                {item.open ? (
                  <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
                    {(['from', 'to'] as const).map((field) => (
                      <TextField
                        key={field}
                        select
                        size="small"
                        fullWidth
                        label={field === 'from' ? 'Desde' : 'Hasta'}
                        value={item[field] ?? (field === 'from' ? '08:00' : '23:00')}
                        onChange={(e) => update(day, { [field]: e.target.value })}
                      >
                        {TIMES.map((t) => (
                          <MenuItem key={t} value={t}>{t}</MenuItem>
                        ))}
                      </TextField>
                    ))}
                  </Box>
                ) : (
                  <Typography variant="caption" sx={{ display: 'block', py: 1.5, textAlign: 'center', color: '#94A3B8' }}>
                    Complejo cerrado en este día
                  </Typography>
                )}
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
