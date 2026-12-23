import { useCallback, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { errorMessage } from 'api';

/** Aviso flotante: `node` se dibuja una vez en la pantalla. */
export function useAlert() {
  const [state, setState] = useState({ open: false, severity: 'success' as 'success' | 'error', text: '' });
  const success = useCallback((text: string) => setState({ open: true, severity: 'success', text }), []);
  const fail = useCallback((e: unknown) => setState({ open: true, severity: 'error', text: errorMessage(e) }), []);
  const close = () => setState((s) => ({ ...s, open: false }));
  const node = (
    <Snackbar anchorOrigin={{ vertical: 'top', horizontal: 'center' }} open={state.open} autoHideDuration={6000} onClose={(_, reason) => reason !== 'clickaway' && close()}>
      <Alert variant="filled" severity={state.severity} onClose={close}>{state.text}</Alert>
    </Snackbar>
  );
  return { success, fail, node };
}
