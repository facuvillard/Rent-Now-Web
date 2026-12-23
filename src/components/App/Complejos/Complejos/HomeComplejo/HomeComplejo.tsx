import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ResponsiveBar } from '@nivo/bar';
import { ResponsivePie } from '@nivo/pie';
import { Box, Card, CardContent, Grid, TextField, Typography } from '@mui/material';
import { getDashboard } from 'api';
import Loading from 'components/utils/Loading';
import { useLoad } from 'components/utils/useLoad';
import { toDateInput } from 'utils/format';

const card = { borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' };

function Empty() {
  return (
    <Box display="flex" alignItems="center" justifyContent="center" height="100%">
      <Typography variant="body2" color="text.secondary">No hay reservas cerradas en esa fecha.</Typography>
    </Box>
  );
}

export default function HomeComplejo() {
  const { idComplejo } = useParams();
  const [date, setDate] = useState(() => toDateInput(new Date()));
  const { data, loading, error } = useLoad(() => getDashboard(idComplejo!, date), [idComplejo, date]);
  const hasData = !!data && data.completed + data.unfulfilled > 0;

  return (
    <Box sx={{ py: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Panel de Control y Estadísticas</Typography>
        <TextField type="date" size="small" label="Fecha" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} InputLabelProps={{ shrink: true }} />
      </Box>
      {loading || !data ? (
        <Loading error={error} />
      ) : (
        <Grid container spacing={3}>
          {[
            ['Reservas Concretadas', data.completed, 'success.dark'],
            ['Reservas Inconclusas', data.unfulfilled, 'error.dark'],
          ].map(([label, value, color]) => (
            <Grid item xs={12} sm={6} key={label}>
              <Card elevation={0} sx={card}>
                <CardContent>
                  <Typography variant="body2" color={color as string} fontWeight={600} textTransform="uppercase">{label}</Typography>
                  <Typography variant="h4" fontWeight={800} color={color as string}>{value}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={card}>
              <CardContent sx={{ height: 420 }}>
                <Typography variant="h6" fontWeight={700}>Reservas por Espacio</Typography>
                <Box height={360}>
                  {hasData ? (
                    <ResponsiveBar
                      data={data.spaces.map((s) => ({ espacio: s.spaceName ?? "", Concretadas: s.completed ?? 0, Inconclusas: s.unfulfilled ?? 0 }))}
                      keys={['Inconclusas', 'Concretadas']}
                      indexBy="espacio"
                      margin={{ top: 20, right: 20, bottom: 70, left: 40 }}
                      padding={0.4}
                      colors={['#EF4444', '#10B981']}
                      legends={[{ dataFrom: 'keys', anchor: 'bottom', direction: 'row', translateY: 60, itemWidth: 110, itemHeight: 18 }]}
                      ariaLabel="Gráfico de reservas por espacio"
                    />
                  ) : (
                    <Empty />
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={card}>
              <CardContent sx={{ height: 420 }}>
                <Typography variant="h6" fontWeight={700}>Reservas por Canal</Typography>
                <Box height={360}>
                  {hasData ? (
                    <ResponsivePie
                      data={[
                        { id: 'Mostrador', value: data.counterBookings },
                        { id: 'App Móvil', value: data.appBookings },
                      ]}
                      margin={{ top: 20, right: 80, bottom: 40, left: 80 }}
                      innerRadius={0.55}
                      padAngle={2}
                      colors={['#2563EB', '#F59E0B']}
                    />
                  ) : (
                    <Empty />
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
