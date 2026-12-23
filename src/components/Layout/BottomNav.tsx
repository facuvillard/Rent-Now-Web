import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { useNavItems } from './useNavItems';

export default function BottomNav() {
  const items = useNavItems();
  const { pathname } = useLocation();
  if (!items.length) return null;
  const current = items.find((i) => pathname.startsWith(i.path))?.path ?? false;

  return (
    <Paper component="nav" elevation={8} square sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 'appBar', pb: 'env(safe-area-inset-bottom)' }}>
      <BottomNavigation showLabels value={current} sx={{ height: 60 }}>
        {items.map((item) => (
          <BottomNavigationAction
            key={item.path}
            component={Link}
            to={item.path}
            value={item.path}
            label={item.text}
            icon={item.icon}
            sx={{ '&.Mui-selected': { color: 'text.primary', bgcolor: 'primary.light' } }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
