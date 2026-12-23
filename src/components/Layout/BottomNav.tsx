import { BottomNavigation, BottomNavigationAction, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import type { NavItem } from './useNavItems';

export default function BottomNav({ items }: { items: NavItem[] }) {
  const { pathname } = useLocation();
  if (!items.length) return null;

  return (
    <Box
      component="nav"
      sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 'appBar', bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider', pb: 'env(safe-area-inset-bottom)' }}
    >
      <BottomNavigation showLabels value={items.find((i) => pathname.startsWith(i.path))?.path ?? false} sx={{ height: 60 }}>
        {items.map((item) => (
          <BottomNavigationAction
            key={item.path}
            component={Link}
            to={item.path}
            value={item.path}
            label={item.text}
            icon={item.icon}
            sx={{ maxWidth: 'none', borderTop: '4px solid transparent', '&.Mui-selected': { borderTopColor: 'secondary.main', '& .MuiBottomNavigationAction-label': { fontWeight: 700, fontSize: '0.75rem' } } }}
          />
        ))}
      </BottomNavigation>
    </Box>
  );
}
