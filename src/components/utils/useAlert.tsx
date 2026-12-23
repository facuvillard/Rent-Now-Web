import { useCallback, useState } from 'react';
import { errorMessage } from 'api';
import AlertCustom from './AlertCustom/AlertCustom';

type Severity = 'success' | 'error' | 'warning' | 'info';

/** Aviso flotante: `node` se dibuja una vez en la pantalla. */
export function useAlert() {
  const [state, setState] = useState({ open: false, type: 'info' as Severity, text: '' });
  const show = useCallback((type: Severity, text: string) => setState({ open: true, type, text }), []);
  const success = useCallback((text: string) => show('success', text), [show]);
  const warn = useCallback((text: string) => show('warning', text), [show]);
  const fail = useCallback((e: unknown) => show('error', typeof e === 'string' ? e : errorMessage(e)), [show]);
  const node = (
    <AlertCustom open={state.open} type={state.type} text={state.text} duration={6000} setOpen={(open) => setState((s) => ({ ...s, open }))} />
  );
  return { success, warn, fail, node };
}
