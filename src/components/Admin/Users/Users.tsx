import { useState } from 'react';
import { Box, Button, Chip, IconButton, Stack, Switch, Tooltip, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { deleteUser, getUsers, setUserEnabled, type User } from 'api';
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
  const [editing, setEditing] = useState<User | 'new'>();
  const [doomed, setDoomed] = useState<User>();
  const alert = useAlert();

  const toggle = async (user: User) => {
    try {
      const saved = await setUserEnabled(user.id, !user.enabled);
      setData((list) => list?.map((u) => (u.id === saved.id ? saved : u)));
    } catch (e) {
      alert.fail(e);
    }
  };

  const remove = async () => {
    try {
      await deleteUser(doomed!.id);
      alert.success('Usuario eliminado con éxito.');
      reload();
    } catch (e) {
      alert.fail(e);
    } finally {
      setDoomed(undefined);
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
        toolbar={<Button variant="contained" size="small" onClick={() => setEditing('new')}>Agregar Usuario</Button>}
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
        actions={(u) => (
          <>
            <Tooltip title="Editar Usuario">
              <IconButton size="small" aria-label={`Editar a ${fullName(u)}`} onClick={() => setEditing(u)}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Eliminar Usuario">
              <IconButton size="small" aria-label={`Eliminar a ${fullName(u)}`} disabled={u.id === me?.id} onClick={() => setDoomed(u)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </>
        )}
      />
      <Modal title={editing === 'new' ? 'Nuevo Usuario' : 'Editar Usuario'} open={!!editing} setOpen={() => setEditing(undefined)} size="md">
        {editing && (
          <UserForm
            user={editing === 'new' ? undefined : editing}
            onCancel={() => setEditing(undefined)}
            onSaved={(message) => {
              setEditing(undefined);
              alert.success(message);
              reload();
            }}
          />
        )}
      </Modal>
      <Modal title="Eliminar Usuario" open={!!doomed} setOpen={() => setDoomed(undefined)}>
        <Typography mb={3}>¿Seguro que querés eliminar a {doomed && fullName(doomed)}? No va a poder ingresar más.</Typography>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button color="inherit" onClick={() => setDoomed(undefined)}>Cancelar</Button>
          <Button variant="contained" color="error" onClick={remove}>Sí, Eliminar</Button>
        </Stack>
      </Modal>
      {alert.node}
    </Box>
  );
}
