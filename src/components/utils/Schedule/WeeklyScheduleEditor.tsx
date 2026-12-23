import { Box, Button, Switch, TextField, Typography } from '@mui/material';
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
    <>
      {WEEKDAYS.map((day) => {
        const item = value[day];
        return (
          <Box key={day} sx={{ display: 'flex', alignItems: 'center', gap: 1, minHeight: 60, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Typography sx={{ width: 78, flexShrink: 0, fontWeight: 600 }}>{DAY_NAMES[day]}</Typography>
            <Switch checked={item.open} onChange={() => update(day, { open: !item.open })} slotProps={{ input: { 'aria-label': `Abre ${DAY_NAMES[day]}` } }} />
            {item.open ? (
              (['from', 'to'] as const).map((field) => (
                <TextField
                  key={field}
                  select
                  size="small"
                  value={item[field] ?? (field === 'from' ? '08:00' : '23:00')}
                  onChange={(e) => update(day, { [field]: e.target.value })}
                  // Selector nativo: en el teléfono abre la rueda del sistema.
                  slotProps={{ select: { native: true }, htmlInput: { 'aria-label': `${DAY_NAMES[day]}, ${field === 'from' ? 'desde' : 'hasta'}` } }}
                  sx={{ flex: '1 1 0', minWidth: 0, maxWidth: 120, '& .MuiInputBase-root': { minHeight: 44 }, '& select': { pl: { xs: 1, sm: 1.5 }, pr: { xs: '8px !important', sm: '28px !important' } }, '& svg': { display: { xs: 'none', sm: 'block' } } }}
                >
                  {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                </TextField>
              ))
            ) : (
              <Typography sx={{ color: 'text.secondary' }}>Cerrado</Typography>
            )}
          </Box>
        );
      })}
      <Button variant="outlined" onClick={copyMonday} sx={{ mt: 2 }}>Copiar el lunes hasta el viernes</Button>
    </>
  );
}
