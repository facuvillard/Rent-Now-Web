import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ResponsiveBar } from '@nivo/bar';
import { ResponsiveHeatMap } from '@nivo/heatmap';
import { Alert, Box, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { endOfMonth, format, parse, subMonths } from 'date-fns';
import { getOccupancy, getSpaces } from 'api';
import Loading from 'components/utils/Loading';
import { useLoad } from 'components/utils/useLoad';
import { toDateInput } from 'utils/format';
import { byBand, byDay } from './occupancy';

const card = { mb: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' };
const month = (value: string) => parse(value, 'yyyy-MM', new Date());

export default function ReporteConcurrencia() {
  const { idComplejo } = useParams();
  const [from, setFrom] = useState(() => format(subMonths(new Date(), 2), 'yyyy-MM'));
  const [to, setTo] = useState(() => format(new Date(), 'yyyy-MM'));
  const [day, setDay] = useState('');
  const valid = from <= to;
  const { data, loading, error } = useLoad(async () => {
    if (!valid) return undefined;
    const [occupancy, spaces] = await Promise.all([
      getOccupancy(idComplejo!, toDateInput(month(from)), toDateInput(endOfMonth(month(to)))),
      getSpaces(idComplejo!),
    ]);
    return { occupancy, spaces };
  }, [idComplejo, from, to]);

  const picker = (label: string, value: string, set: (v: string) => void) => (
    <TextField type="month" size="small" label={label} value={value} onChange={(e) => e.target.value && set(e.target.value)} InputLabelProps={{ shrink: true }} />
  );
  const heat = data ? byDay(data.occupancy, data.spaces) : [];

  return (
    <Box sx={{ py: 2 }}>
      <Typography variant="h5" fontWeight={700} mb={2}>Reporte de Concurrencia Histórica</Typography>
      <Stack direction="row" spacing={2} mb={3}>
        {picker('Desde', from, setFrom)}
        {picker('Hasta', to, setTo)}
      </Stack>
      {!valid ? (
        <Alert severity="warning">El mes inicial no puede ser posterior al final.</Alert>
      ) : loading || !data ? (
        <Loading error={error} />
      ) : !heat.length ? (
        <Alert severity="info">No hay reservas en el período seleccionado.</Alert>
      ) : (
        <>
          <Card elevation={0} sx={card}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>Ocupación por Día y Tipo de Deporte</Typography>
              <Typography variant="body2" color="text.secondary">Hacé click en una celda para ver las franjas horarias.</Typography>
              <Box height={120 + heat.length * 60}>
                <ResponsiveHeatMap
                  data={heat}
                  margin={{ top: 70, right: 40, bottom: 20, left: 130 }}
                  axisTop={{ tickRotation: -45 }}
                  colors={{ type: 'sequential', scheme: 'oranges' }}
                  borderRadius={4}
                  onClick={(cell) => setDay(String(cell.data.x))}
                />
              </Box>
            </CardContent>
          </Card>
          {day && (
            <Card elevation={0} sx={card}>
              <CardContent>
                <Typography variant="h6" fontWeight={700}>Distribución por Franja Horaria — {day}</Typography>
                <Box height={360}>
                  <ResponsiveBar
                    data={byBand(data.occupancy, data.spaces, day)}
                    keys={heat.map((h) => h.id)}
                    indexBy="franja"
                    margin={{ top: 20, right: 150, bottom: 40, left: 40 }}
                    padding={0.35}
                    colors={{ scheme: 'paired' }}
                    legends={[{ dataFrom: 'keys', anchor: 'bottom-right', direction: 'column', translateX: 140, itemWidth: 130, itemHeight: 20 }]}
                  />
                </Box>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </Box>
  );
}
