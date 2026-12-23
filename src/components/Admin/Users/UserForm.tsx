import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Grid, MenuItem, Stack, TextField } from '@mui/material';
import { createUser, errorMessage, type Role } from 'api';

export const ROLES: Record<Role, string> = { ADMIN: 'Administrador de Plataforma', OWNER: 'Administrador de Complejo', CLIENT: 'Cliente' };

interface Props {
  onSaved: (message: string) => void;
  onCancel: () => void;
}

/** No hay contraseñas: en el alta la persona recibe un enlace para definir la suya. */
export default function UserForm({ onSaved, onCancel }: Props) {
  const [value, setValue] = useState({ firstName: '', lastName: '', email: '', role: 'OWNER' as Role, phone: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!value.firstName.trim() || !value.lastName.trim() || !/^\S+@\S+\.\S+$/.test(value.email)) {
      return setError('Completá nombre, apellido y un email válido.');
    }
    setBusy(true);
    setError('');
    try {
      await createUser(value);
      onSaved(`Usuario creado. Enviamos a ${value.email} el enlace para definir su contraseña.`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  };

  const field = (key: 'firstName' | 'lastName' | 'email' | 'phone', label: string) => (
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
      </Grid>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Stack className="dialog-actions" direction="row" spacing={2} justifyContent="flex-end" mt={2}>
        <Button color="inherit" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="contained" disabled={busy}>Crear Usuario</Button>
      </Stack>
    </Box>
  );
}
