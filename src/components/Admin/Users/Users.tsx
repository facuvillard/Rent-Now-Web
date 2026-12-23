import { useState } from 'react';
import { Box, Button, Chip, Switch } from '@mui/material';
import { getUsers, setUserEnabled, type User } from 'api';
import { useAuth } from 'auth/AuthProvider';
import DataTable from 'components/utils/DataTable/DataTable';
import Modal from 'components/utils/Dialog/Dialog';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { fullName } from 'utils/format';
import UserForm, { ROLES } from './UserForm';

export default function Users() {
  const { user: me } = useAuth();
  const { data, setData, loading, error, reload } = useLoad(getUsers, []);
  const [creating, setCreating] = useState(false);
  const alert = useAlert();

  const toggle = async (user: User) => {
    try {
      const saved = await setUserEnabled(user.id, !user.enabled);
      setData((list) => list?.map((u) => (u.id === saved.id ? saved : u)));
    } catch (e) {
      alert.fail(e);
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      <DataTable
        title="Gestión de Usuarios y Roles"
        rows={data}
        loading={loading && !data}
        error={error}
        rowKey={(u) => u.id}
        toolbar={<Button variant="contained" size="small" onClick={() => setCreating(true)}>Agregar Usuario</Button>}
        columns={[
          { title: 'NOMBRE', value: fullName },
          { title: 'EMAIL', value: (u) => u.email },
          { title: 'ROL', value: (u) => ROLES[u.role], render: (u) => <Chip size="small" label={ROLES[u.role]} color={u.role === 'ADMIN' ? 'primary' : 'default'} /> },
          { title: 'TELÉFONO', value: (u) => u.phone || '-' },
          {
            title: 'HABILITADO',
            value: (u) => (u.enabled ? 'Sí' : 'No'),
            render: (u) => (
              <Switch checked={u.enabled} disabled={u.id === me?.id} onChange={() => toggle(u)} inputProps={{ 'aria-label': `Habilitar a ${fullName(u)}` }} />
            ),
          },
        ]}
      />
      <Modal title="Nuevo Usuario" open={creating} setOpen={() => setCreating(false)} size="md">
        {creating && (
          <UserForm
            onCancel={() => setCreating(false)}
            onSaved={(message) => {
              setCreating(false);
              alert.success(message);
              reload();
            }}
          />
        )}
      </Modal>
      {alert.node}
    </Box>
  );
}
