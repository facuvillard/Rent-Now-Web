import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Box, Button, Card, Chip, DialogActions, DialogContent, Typography } from '@mui/material';
import { deleteSpace, getSpaces, type Space } from 'api';
import Modal from 'components/utils/Dialog/Dialog';
import Loading from 'components/utils/Loading';
import PageHeader from 'components/utils/PageHeader';
import Thumb from 'components/utils/Thumb';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { sportName } from 'constants/spaces';
import { money } from 'utils/format';

export default function Espacios() {
  const { idComplejo } = useParams();
  const { data: spaces, loading, error, reload } = useLoad(() => getSpaces(idComplejo!), [idComplejo]);
  const [doomed, setDoomed] = useState<Space>();
  const [busy, setBusy] = useState(false);
  const alert = useAlert();
  const base = `/app/complejos/${idComplejo}/espacios`;

  const remove = async () => {
    setBusy(true);
    try {
      await deleteSpace(doomed!.id);
      alert.success('Cancha eliminada');
      reload();
    } catch (e) {
      alert.fail(e);
    } finally {
      setBusy(false);
      setDoomed(undefined);
    }
  };

  return (
    <>
      <PageHeader title="Canchas" action={<Button component={Link} to={`${base}/registrar`} variant="contained">Nueva cancha</Button>} />
      {!spaces || loading ? (
        <Loading error={error} />
      ) : !spaces.length ? (
        <Typography>No hay canchas cargadas. Creá la primera para empezar a recibir reservas.</Typography>
      ) : (
        <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {spaces.map((space) => (
            <Card key={space.id} sx={{ display: 'flex' }}>
              <Thumb src={space.photos[0]} />
              <Box sx={{ p: 2, pb: 1, minWidth: 0, flexGrow: 1 }}>
                <Typography variant="h3" component="h2">{space.name}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{sportName(space.spaceType)} · turnos de {space.turnMinutes} min</Typography>
                <Typography sx={{ fontWeight: 600 }}>{money(space.price)} por hora</Typography>
                {space.status !== 'Disponible' && <Chip size="small" color="warning" variant="outlined" label="En mantenimiento" sx={{ mt: 0.5 }} />}
                <Box sx={{ display: 'flex', ml: -1, mt: 0.5 }}>
                  <Button component={Link} to={`${base}/${space.id}/modificar`}>Editar</Button>
                  <Button color="error" onClick={() => setDoomed(space)}>Eliminar</Button>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      )}
      <Modal title={`¿Eliminar ${doomed?.name ?? ''}?`} open={!!doomed} onClose={() => setDoomed(undefined)}>
        <DialogContent>Deja de aparecer en la web. Sus reservas ya cargadas no se cancelan solas.</DialogContent>
        <DialogActions>
          <Button onClick={() => setDoomed(undefined)}>No, volver</Button>
          <Button variant="contained" color="error" disabled={busy} onClick={remove}>Sí, eliminar</Button>
        </DialogActions>
      </Modal>
      {alert.node}
    </>
  );
}
