import { useEffect, useRef } from 'react';
import { Box, Divider, Typography } from '@mui/material';

declare global {
  interface Window {
    google?: typeof google & {
      accounts: {
        id: {
          initialize(config: { client_id: string; callback: (response: { credential: string }) => void }): void;
          renderButton(element: HTMLElement, options: Record<string, unknown>): void;
        };
      };
    };
  }
}

const SCRIPT = 'https://accounts.google.com/gsi/client';

/** Botón de Google Identity Services. Sin VITE_GOOGLE_CLIENT_ID no se muestra. */
export default function GoogleButton({ onToken }: { onToken: (idToken: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  callback.current = onToken;
  const clientId: string | undefined = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;
    const render = () => {
      const id = window.google?.accounts?.id;
      if (!id || !container.current) return;
      id.initialize({ client_id: clientId, callback: (r) => callback.current(r.credential) });
      id.renderButton(container.current, { theme: 'outline', size: 'large', text: 'continue_with', width: 300, locale: 'es' });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', render);
    render();
    return () => script.removeEventListener('load', render);
  }, [clientId]);

  if (!clientId) return null;
  return (
    <>
      <Divider sx={{ my: 2 }}>
        <Typography variant="caption" color="text.secondary">
          O CONTINUÁ CON
        </Typography>
      </Divider>
      <Box ref={container} sx={{ display: 'flex', justifyContent: 'center' }} />
    </>
  );
}
