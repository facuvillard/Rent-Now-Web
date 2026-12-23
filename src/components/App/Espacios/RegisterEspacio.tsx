import { Link, useNavigate, useParams } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { createSpace } from 'api';
import SpaceForm from './SpaceForm';

export default function RegisterEspacio() {
  const { idComplejo } = useParams();
  const navigate = useNavigate();
  const back = `/app/complejos/${idComplejo}/espacios`;
  return (
    <Box sx={{ py: 2, maxWidth: 900, mx: 'auto' }}>
      <Button component={Link} to={back} variant="outlined" color="inherit" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>Volver</Button>
      <SpaceForm
        submitLabel="Registrar Espacio"
        onSubmit={async (input) => {
          await createSpace({ ...input, complexId: idComplejo });
          navigate(back);
        }}
      />
    </Box>
  );
}
