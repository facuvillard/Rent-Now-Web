import type { ReactElement } from 'react';
import { useLocation } from 'react-router-dom';
import BusinessIcon from '@mui/icons-material/Business';
import GroupIcon from '@mui/icons-material/Group';
import SettingsIcon from '@mui/icons-material/Settings';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import TodayIcon from '@mui/icons-material/Today';
import { useAuth } from 'auth/AuthProvider';
import * as Routes from 'constants/routes';

export interface NavItem {
  text: string;
  path: string;
  icon: ReactElement;
}

/** Entradas del menú según el rol; el dueño las ve dentro de un complejo. */
export function useNavItems(): NavItem[] {
  const { pathname } = useLocation();
  const { user } = useAuth();
  if (user?.role === 'ADMIN') {
    return [
      { text: 'Complejos', path: Routes.ADMIN_COMPLEJOS, icon: <BusinessIcon /> },
      { text: 'Usuarios', path: Routes.USUARIOS, icon: <GroupIcon /> },
    ];
  }
  const id = pathname.match(/^\/app\/complejos\/([^/]+)/)?.[1];
  if (!id || id === 'registrar') return [];
  return [
    { text: 'Agenda', path: `${Routes.COMPLEJOS}/${id}/agenda`, icon: <TodayIcon /> },
    { text: 'Canchas', path: `${Routes.COMPLEJOS}/${id}/espacios`, icon: <SportsSoccerIcon /> },
    { text: 'Mi complejo', path: `${Routes.COMPLEJOS}/${id}/modificar`, icon: <SettingsIcon /> },
  ];
}
