import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Grid, MenuItem, Stack, TextField } from '@mui/material';
import { createUser, errorMessage, updateUser, type Role, type User } from 'api';
import LocationFields from 'components/utils/LocationFields';

export const ROLES: Record<Role, string> = { ADMIN: 'Administrador de Plataforma', OWNER: 'Administrador de Complejo', CLIENT: 'Cliente' };

interface Props {
  user?: User;
  onSaved: (message: string) => void;
  onCancel: () => void;
}

/** No hay contraseñas: en el alta la persona recibe un enlace para definir la suya. */
export default function UserForm({ user, onSaved, onCancel }: Props) {
  const [value, setValue] = useState({
    firstName: user?.firstName ?? '', lastName: user?.lastName ?? '', email: user?.email ?? '',
    role: (user?.role ?? 'OWNER') as Role, phone: user?.phone ?? '', province: user?.province ?? '',
    city: user?.city ?? '', address: user?.address ?? '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!value.firstName.trim() || !value.lastName.trim() || !/^\S+@\S+\.\S+$/.test(value.email)) {
      return setError('Completá nombre, apellido y un email válido.');
    }
    setBusy(true);
    setError('');
    const input = { ...value, birthDate: user?.birthDate ?? undefined };
    try {
      if (user) await updateUser(user.id, input);
      else await createUser(input);
      onSaved(user ? 'Usuario actualizado con éxito' : `Usuario creado. Enviamos a ${value.email} el enlace para definir su contraseña.`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  };

  const field = (key: 'firstName' | 'lastName' | 'email' | 'phone' | 'address', label: string) => (
    <Grid item xs={12} sm={6}>
      <TextField fullWidth label={label} value={value[key]} onChange={(e) => setValue((v) => ({ ...v, [key]: e.target.value }))} />
    </Grid>
  );

  return (
    <Box component="form" noValidate onSubmit={submit}>
      <Grid container spacing={2}>
        {field('firstName', 'Nombres')}
        {field('lastName', 'Apellidos')}
        {field('email', 'Email')}
        <Grid item xs={12} sm={6}>
          <TextField select fullWidth label="Rol" value={value.role} onChange={(e) => setValue((v) => ({ ...v, role: e.target.value as Role }))}>
            {Object.entries(ROLES).map(([role, label]) => (
              <MenuItem key={role} value={role}>{label}</MenuItem>
            ))}
          </TextField>
        </Grid>
        {field('phone', 'Teléfono')}
        {field('address', 'Dirección')}
        <Grid item xs={12}>
          <LocationFields province={value.province} city={value.city} onChange={(province, city) => setValue((v) => ({ ...v, province, city }))} />
        </Grid>
      </Grid>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
        <Button color="inherit" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={busy}>{user ? 'Guardar Cambios' : 'Crear Usuario'}</Button>
      </Stack>
    </Box>
  );
}
