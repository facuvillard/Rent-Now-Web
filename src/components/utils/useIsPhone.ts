import { useMediaQuery, useTheme } from '@mui/material';

export const useIsPhone = () => useMediaQuery(useTheme().breakpoints.down('md'), { noSsr: true });
