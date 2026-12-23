import { useContext, useState } from 'react';
import { AppBar, IconButton, ListItemIcon, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import LogoutIcon from '@mui/icons-material/Logout';
import StadiumIcon from '@mui/icons-material/Stadium';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
import { clearSession } from 'auth/session';
import { ComplejoContext } from 'components/App/Context/ComplejoContext';
import { COMPLEJOS, LOGIN } from 'constants/routes';
import { WHATSAPP_URL } from 'constants/support';

export default function PhoneBar({ title }: { title: string }) {
  const complex = useContext(ComplejoContext);
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  return (
    <AppBar position="fixed" color="secondary">
      <Toolbar>
        <Typography component="h1" variant="h6" noWrap fontWeight={700} flexGrow={1}>
          {complex?.name || title}
        </Typography>
        <IconButton color="inherit" edge="end" aria-label="Más opciones" onClick={(e) => setAnchor(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
          {complex?.name && (
            <MenuItem onClick={() => (setAnchor(null), navigate(COMPLEJOS))}>
              <ListItemIcon><StadiumIcon /></ListItemIcon>Mis complejos
            </MenuItem>
          )}
          {WHATSAPP_URL && (
            <MenuItem component="a" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setAnchor(null)}>
              <ListItemIcon><WhatsAppIcon /></ListItemIcon>Ayuda por WhatsApp
            </MenuItem>
          )}
          <MenuItem onClick={() => (clearSession(), navigate(LOGIN))}>
            <ListItemIcon><LogoutIcon /></ListItemIcon>Cerrar sesión
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
