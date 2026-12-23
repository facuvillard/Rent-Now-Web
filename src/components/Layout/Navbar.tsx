import { useContext } from 'react';
import { AppBar, Box, Chip, IconButton, Stack, Toolbar, Tooltip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import LogoutIcon from '@mui/icons-material/Logout';
import StadiumIcon from '@mui/icons-material/Stadium';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import logoHorizontal from '../../assets/img/logos/logo-horizontal-blanco.png';
import { clearSession } from 'auth/session';
import { ComplejoContext } from 'components/App/Context/ComplejoContext';
import { WHATSAPP_URL } from 'constants/support';

export default function Navbar({ withoutSidebar, sideBarOpenHandler, isSideBarOpen }: {
  withoutSidebar?: boolean;
  sideBarOpenHandler?: () => void;
  isSideBarOpen?: boolean;
}) {
  const currentComplejo = useContext(ComplejoContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: "#1E293B",
        color: "#FFFFFF",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: 64, px: { xs: 1.5, sm: 3 } }}>
        {/* Left: Sidebar Toggle or Logo */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {!withoutSidebar ? (
            <IconButton
              color="inherit"
              edge="start"
              onClick={sideBarOpenHandler}
              sx={{ mr: 1 }}
              aria-label="Abrir menú"
            >
              {isSideBarOpen ? <ChevronLeftIcon /> : <MenuIcon />}
            </IconButton>
          ) : null}

          <Box
            component={RouterLink}
            to="/app/complejos"
            sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <Box
              component="img"
              src={logoHorizontal}
              alt="RentNow"
              sx={{ height: 32, display: "block" }}
            />
          </Box>
        </Stack>

        {/* Center: Current Complejo Badge */}
        {currentComplejo?.name && (
          <Chip
            icon={<StadiumIcon sx={{ color: "primary.main !important" }} />}
            label={currentComplejo.name}
            sx={{
              bgcolor: "rgba(255, 255, 255, 0.08)",
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "0.85rem",
              borderRadius: 2,
              display: { xs: "none", sm: "inline-flex" },
            }}
          />
        )}

        {/* Right: Actions */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {WHATSAPP_URL && (
            <Tooltip title="Ayuda por WhatsApp">
              <IconButton color="inherit" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
              </IconButton>
            </Tooltip>
          )}

          <Tooltip title="Cerrar Sesión">
            <IconButton
              color="inherit"
              onClick={handleLogout}
              sx={{ "&:hover": { color: "error.main" } }}
            >
              <LogoutIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>

    </AppBar>
  );
}
