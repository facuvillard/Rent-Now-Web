import { useState } from 'react';
import { ResponsiveBar } from '@nivo/bar';
import { Box, Card, CardContent, TextField, Typography } from '@mui/material';
import { getRanking } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import { useLoad } from 'components/utils/useLoad';
import { toDateInput } from 'utils/format';

export default function RankingConcurrencia() {
  const [date, setDate] = useState(() => toDateInput(new Date()));
  const { data, loading, error } = useLoad(() => getRanking(date), [date]);
  const ranked = (data ?? []).map((entry, i) => ({ ...entry, position: i + 1 }));
  const top = ranked.filter((r) => r.bookings > 0).slice(0, 5).reverse();

  return (
    <Box sx={{ py: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Ranking de Complejos por Concurrencia</Typography>
        <TextField type="date" size="small" label="Fecha" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} InputLabelProps={{ shrink: true }} />
      </Box>
      <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ height: 360 }}>
          {!loading && !top.length ? (
            <Box display="flex" alignItems="center" justifyContent="center" height="100%">
              <Typography color="text.secondary">No hay reservas en esa fecha.</Typography>
            </Box>
          ) : (
            <ResponsiveBar
              layout="horizontal"
              data={top.map((r) => ({ complejo: r.complexName, Reservas: r.bookings }))}
              keys={['Reservas']}
              indexBy="complejo"
              margin={{ top: 10, right: 30, bottom: 40, left: 160 }}
              padding={0.4}
              colors={['#F59E0B']}
              borderRadius={6}
              labelTextColor="#FFFFFF"
            />
          )}
        </CardContent>
      </Card>
      <DataTable
        title="Posiciones del Ranking"
        rows={ranked}
        loading={loading}
        error={error}
        rowKey={(r) => r.complexId}
        columns={[
          { title: '#', value: (r) => r.position },
          { title: 'COMPLEJO', value: (r) => r.complexName },
          { title: 'RESERVAS', value: (r) => r.bookings },
        ]}
      />
    </Box>
  );
}
