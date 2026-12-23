import { Link, Navigate, useLocation } from 'react-router-dom';
import { Box, Button, Card, CardActionArea, Chip, Typography } from '@mui/material';
import { getMyComplexes, type Complex } from 'api';
import Loading from 'components/utils/Loading';
import PageHeader from 'components/utils/PageHeader';
import Thumb from 'components/utils/Thumb';
import { useLoad } from 'components/utils/useLoad';
import * as Routes from 'constants/routes';
import { address } from 'utils/format';

const agenda = (c: Complex) => `${Routes.COMPLEJOS}/${c.id}/agenda`;

export default function Complejos() {
  const { data, loading, error } = useLoad(getMyComplexes, []);
  const all = (useLocation().state as { all?: boolean } | null)?.all;

  if (loading || error || !data) return <Loading error={error} />;
  // Con un solo complejo la lista no aporta nada; desde el menú se la puede pedir igual.
  if (data.length === 1 && data[0].enabled && !all) return <Navigate to={agenda(data[0])} replace />;

  const create = <Button component={Link} to={Routes.REGISTRAR_COMPLEJO} variant="contained">Nuevo complejo</Button>;
  if (!data.length) {
    return (
      <>
        <PageHeader title="Registrá tu complejo" />
        <Typography sx={{ mb: 2 }}>Cargá tus datos para empezar a recibir reservas.</Typography>
        {create}
      </>
    );
  }

  return (
    <>
      <PageHeader title="Mis complejos" action={create} />
      <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        {data.map((c) => {
          const content = (
            <>
              <Thumb src={c.photos[0]} />
              <Box sx={{ p: 2, minWidth: 0 }}>
                <Typography variant="h3" component="h2">{c.name}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{address(c)}</Typography>
                {!c.enabled && <Chip size="small" color="warning" variant="outlined" label="Pendiente de habilitación" sx={{ mt: 1 }} />}
              </Box>
            </>
          );
          const row = { display: 'flex', alignItems: 'stretch', height: '100%' };
          return (
            <Card key={c.id}>
              {c.enabled ? <CardActionArea component={Link} to={agenda(c)} sx={row}>{content}</CardActionArea> : <Box sx={row}>{content}</Box>}
            </Card>
          );
        })}
      </Box>
    </>
  );
}
