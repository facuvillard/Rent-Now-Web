import { useParams } from 'react-router-dom';
import { Box, Rating, Typography } from '@mui/material';
import { getReviews } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import { useLoad } from 'components/utils/useLoad';
import { dateTime } from 'utils/format';

export default function ValoracionesList() {
  const { idComplejo } = useParams();
  const { data, loading, error } = useLoad(() => getReviews(idComplejo!), [idComplejo]);
  const average = data?.length ? data.reduce((sum, r) => sum + r.score, 0) / data.length : 0;

  return (
    <Box sx={{ py: 2 }}>
      <Typography variant="h5" fontWeight={700}>Opiniones y Valoraciones</Typography>
      {average > 0 && (
        <Box display="flex" alignItems="center" gap={1} my={2}>
          <Typography variant="h4" fontWeight={800}>{average.toFixed(1)}</Typography>
          <Rating value={average} precision={0.5} readOnly />
          <Typography variant="body2" color="text.secondary">{data!.length} reseña(s)</Typography>
        </Box>
      )}
      <DataTable
        title="Listado de Calificaciones"
        rows={data}
        loading={loading}
        error={error}
        empty="Todavía no hay valoraciones"
        rowKey={(r) => r.id}
        columns={[
          { title: 'FECHA', value: (r) => dateTime(r.createdAt) },
          { title: 'CLIENTE', value: (r) => r.clientName },
          { title: 'PUNTAJE', value: (r) => r.score, render: (r) => <Rating readOnly value={r.score} size="small" /> },
          { title: 'COMENTARIO', value: (r) => r.comment || 'Sin comentario' },
        ]}
      />
    </Box>
  );
}
