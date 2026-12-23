import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, DialogActions, DialogContent, MenuItem, TextField } from '@mui/material';
import { createUser, errorMessage, type Role } from 'api';
import { dialogForm } from 'components/utils/Dialog/Dialog';
import { Fields } from 'components/utils/FormCard';

export const ROLES: Record<Role, string> = { ADMIN: 'Administrador', OWNER: 'Dueño de complejo', CLIENT: 'Cliente' };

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
    <TextField fullWidth label={label} value={value[key]} onChange={(e) => setValue((v) => ({ ...v, [key]: e.target.value }))} />
  );

  return (
    <Box component="form" noValidate onSubmit={submit} sx={dialogForm}>
      <DialogContent>
        <Fields>
          {field('firstName', 'Nombre')}
          {field('lastName', 'Apellido')}
          {field('email', 'Email')}
          {field('phone', 'Teléfono (opcional)')}
          <TextField select fullWidth label="Rol" value={value.role} onChange={(e) => setValue((v) => ({ ...v, role: e.target.value as Role }))}>
            {Object.entries(ROLES).map(([role, label]) => <MenuItem key={role} value={role}>{label}</MenuItem>)}
          </TextField>
        </Fields>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Volver</Button>
        <Button type="submit" variant="contained" disabled={busy}>Crear usuario</Button>
      </DialogActions>
    </Box>
  );
}
