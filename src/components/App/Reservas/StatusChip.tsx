import { Chip } from '@mui/material';
import type { BookingStatus } from 'api';
import { STATUS } from 'constants/status';

export default function StatusChip({ status }: { status: BookingStatus }) {
  return <Chip size="small" label={STATUS[status].label} sx={{ bgcolor: STATUS[status].color, color: '#fff', fontWeight: 600 }} />;
}
