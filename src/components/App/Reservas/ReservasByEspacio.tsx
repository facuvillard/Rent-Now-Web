import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, Box, Button, Fab, Paper, Tab, Tabs } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { getSpaces } from 'api';
import Loading from 'components/utils/Loading';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import EspacioCalendar from './EspacioCalendar';
import RegisterReserva from './RegisterReserva';

export default function ReservasByEspacio() {
  const { idComplejo } = useParams();
  const { data: spaces, error } = useLoad(() => getSpaces(idComplejo!), [idComplejo]);
  const [tab, setTab] = useState('');
  const [registering, setRegistering] = useState(false);
  const alert = useAlert();

  if (!spaces) return <Loading error={error} />;
  if (!spaces.length) {
    return (
      <Alert
        severity="warning"
        action={<Button color="inherit" component={Link} to={`/app/complejos/${idComplejo}/espacios/registrar`}>Registrar Espacio</Button>}
      >
        Para gestionar el calendario de reservas necesitás registrar al menos un espacio deportivo.
      </Alert>
    );
  }
  const space = spaces.find((s) => s.id === tab) ?? spaces[0];

  return (
    <Box sx={{ py: 2 }}>
      <Paper elevation={0} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 2 }}>
        <Tabs value={space.id} onChange={(_, value: string) => setTab(value)} variant="scrollable" scrollButtons="auto">
          {spaces.map((s) => (
            <Tab key={s.id} value={s.id} label={`${s.name} (${s.spaceType})`} />
          ))}
        </Tabs>
      </Paper>
      {registering ? (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
          <RegisterReserva
            key={space.id}
            complexId={idComplejo!}
            space={space}
            onCreated={(message) => {
              setRegistering(false);
              alert.success(message);
            }}
          />
        </Paper>
      ) : (
        <EspacioCalendar complexId={idComplejo!} space={space} />
      )}
      <Fab variant="extended" color={registering ? 'secondary' : 'primary'} onClick={() => setRegistering((v) => !v)} sx={{ position: 'fixed', bottom: 24, right: 24 }}>
        {registering ? <CalendarMonthIcon sx={{ mr: 1 }} /> : <AddIcon sx={{ mr: 1 }} />}
        {registering ? 'Ver Calendario' : 'Nueva Reserva'}
      </Fab>
      {alert.node}
    </Box>
  );
}
