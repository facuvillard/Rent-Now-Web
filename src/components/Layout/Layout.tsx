import { useContext, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Container, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import logo from 'assets/img/logos/logo-horizontal-blanco.png';
import { useAuth } from 'auth/AuthProvider';
import { clearSession } from 'auth/session';
import { ComplejoContext } from 'components/App/Context/ComplejoContext';
import { useIsPhone } from 'components/utils/useIsPhone';
import { COMPLEJOS, HOME, LOGIN } from 'constants/routes';
import { WHATSAPP_URL } from 'constants/support';
import BottomNav from './BottomNav';
import { useNavItems } from './useNavItems';

/** Una sola barra: en escritorio lleva la navegación; en el teléfono la navegación va abajo. */
export default function Layout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const complex = useContext(ComplejoContext);
  const items = useNavItems();
  const phone = useIsPhone();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const run = (action: () => void) => () => {
    setAnchor(null);
    action();
  };

  return (
    <Box sx={{ minHeight: '100vh', pb: phone && items.length ? 10 : 0 }}>
      <AppBar position="sticky">
        <Container maxWidth="lg" disableGutters>
          <Toolbar sx={{ gap: 1 }}>
            {(!phone || !complex) && (
              <Link to={HOME} style={{ display: 'flex' }}>
                <Box component="img" src={logo} alt="Rent Now, inicio" sx={{ height: 30, mr: 2 }} />
              </Link>
            )}
            {!phone && !!items.length && (
              <Box component="nav" sx={{ display: 'flex', alignSelf: 'stretch' }}>
                {items.map((item) => {
                  const current = pathname.startsWith(item.path);
                  return (
                    <Button
                      key={item.path}
                      color="inherit"
                      component={Link}
                      to={item.path}
                      aria-current={current ? 'page' : undefined}
                      sx={{ px: 2, borderRadius: 0, borderBottom: '4px solid', borderTop: '4px solid transparent', borderBottomColor: current ? 'secondary.main' : 'transparent' }}
                    >
                      {item.text}
                    </Button>
                  );
                })}
              </Box>
            )}
            <Typography noWrap sx={{ ml: phone ? 0 : 'auto', mr: phone ? 'auto' : 0, fontWeight: 700 }}>{complex?.name}</Typography>
            <IconButton color="inherit" edge="end" aria-label="Mi cuenta" onClick={(e) => setAnchor(e.currentTarget)}>
              <AccountCircleIcon />
            </IconButton>
            <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
              <MenuItem disabled>{user?.email}</MenuItem>
              {complex && <MenuItem onClick={run(() => navigate(COMPLEJOS, { state: { all: true } }))}>Mis complejos</MenuItem>}
              {WHATSAPP_URL && <MenuItem component="a" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={run(() => {})}>Ayuda por WhatsApp</MenuItem>}
              <MenuItem onClick={run(() => (clearSession(), navigate(LOGIN)))}>Cerrar sesión</MenuItem>
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>
      <Container component="main" maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, md: 3 } }}>{children}</Container>
      {phone && <BottomNav items={items} />}
    </Box>
  );
}
