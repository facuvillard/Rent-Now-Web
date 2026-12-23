import { useState } from 'react';
import { Button, Switch } from '@mui/material';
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
    <>
      <DataTable
        title="Usuarios"
        rows={data}
        loading={loading && !data}
        error={error}
        rowKey={(u) => u.id}
        toolbar={<Button variant="contained" onClick={() => setCreating(true)}>Nuevo usuario</Button>}
        columns={[
          { title: 'Nombre', value: fullName },
          { title: 'Email', value: (u) => u.email },
          { title: 'Rol', value: (u) => ROLES[u.role] },
          { title: 'Teléfono', value: (u) => u.phone || '-' },
          {
            title: 'Habilitado',
            value: (u) => (u.enabled ? 'Sí' : 'No'),
            render: (u) => (
              <Switch checked={u.enabled} disabled={u.id === me?.id} onChange={() => toggle(u)} slotProps={{ input: { 'aria-label': `Habilitar a ${fullName(u)}` } }} />
            ),
          },
        ]}
      />
      <Modal title="Nuevo usuario" form open={creating} onClose={() => setCreating(false)}>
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
    </>
  );
}
