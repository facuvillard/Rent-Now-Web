import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Grid, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { deleteSpace, getSpaces, type Space } from 'api';
import imgPlaceHolder from 'assets/img/image-placeholder.png';
import Modal from 'components/utils/Dialog/Dialog';
import Loading from 'components/utils/Loading';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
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
      alert.success('Se ha eliminado el espacio con éxito');
      reload();
    } catch (e) {
      alert.fail(e);
    } finally {
      setBusy(false);
      setDoomed(undefined);
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>Canchas y Espacios Deportivos</Typography>
        <Button component={Link} to={`${base}/registrar`} variant="contained" startIcon={<AddIcon />}>Nuevo Espacio</Button>
      </Box>
      {!spaces ? (
        <Loading error={error} />
      ) : loading ? (
        <Loading />
      ) : !spaces.length ? (
        <Alert severity="info">No tienes espacios registrados. Creá el primero para comenzar a recibir reservas.</Alert>
      ) : (
        <Grid container spacing={3}>
          {spaces.map((space) => (
            <Grid key={space.id} item xs={12} sm={6} md={4} lg={3}>
              <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                <CardMedia component="img" height="180" image={space.photos[0] ?? imgPlaceHolder} alt={space.name} />
                <CardContent>
                  <Typography variant="h6" fontWeight={700} noWrap>{space.name}</Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.5} my={1}>
                    <Chip label={space.spaceType} size="small" variant="outlined" />
                    {space.infrastructure && <Chip label={space.infrastructure} size="small" variant="outlined" />}
                    <Chip label={space.status} size="small" color={space.status === 'Disponible' ? 'success' : 'default'} />
                  </Stack>
                  {space.capacity && <Typography variant="body2" color="text.secondary">Capacidad: {space.capacity} jugadores</Typography>}
                  {space.floorType && <Typography variant="body2" color="text.secondary">Piso: {space.floorType}</Typography>}
                  <Typography variant="h6" color="primary.main" fontWeight={700}>{money(space.price)} / hora</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between' }}>
                  <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => setDoomed(space)}>Eliminar</Button>
                  <Button size="small" variant="outlined" startIcon={<EditIcon />} component={Link} to={`${base}/${space.id}/modificar`}>Editar</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      <Modal title={`¿Eliminar espacio "${doomed?.name ?? ''}"?`} open={!!doomed} setOpen={() => setDoomed(undefined)}>
        <Typography mb={3}>El espacio deja de aparecer en el catálogo. Sus reservas ya cargadas no se cancelan solas.</Typography>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button color="inherit" onClick={() => setDoomed(undefined)}>Cancelar</Button>
          <Button variant="contained" color="error" disabled={busy} onClick={remove}>Sí, Eliminar</Button>
        </Stack>
      </Modal>
      {alert.node}
    </Box>
  );
}
