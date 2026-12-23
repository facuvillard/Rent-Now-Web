import { Link, useParams } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getSpace, updateSpace } from 'api';
import Loading from 'components/utils/Loading';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import SpaceForm from './SpaceForm';

export default function EditEspacio() {
  const { idComplejo, idEspacio } = useParams();
  const alert = useAlert();
  const { data: space, loading, error } = useLoad(() => getSpace(idEspacio!), [idEspacio]);
  if (loading || error || !space) return <Loading error={error} />;
  return (
    <Box sx={{ py: 2, maxWidth: 900, mx: 'auto' }}>
      <Button component={Link} to={`/app/complejos/${idComplejo}/espacios`} variant="outlined" color="inherit" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Volver
      </Button>
      <Typography variant="h5" fontWeight={700} mb={2}>Editar Cancha: {space.name}</Typography>
      <SpaceForm
        space={space}
        submitLabel="Actualizar Datos"
        onSubmit={async (input) => {
          await updateSpace(space.id, input);
          alert.success('Espacio actualizado correctamente');
        }}
      />
      {alert.node}
    </Box>
  );
}
