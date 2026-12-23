import { useState, type ReactNode } from 'react';
import {
  Box, IconButton, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination,
  TableRow, TextField, Tooltip, Typography,
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SearchIcon from '@mui/icons-material/Search';
import Loading from '../Loading';
import { useIsPhone } from '../useIsPhone';

export interface Column<T> {
  title: string;
  /** Texto de la celda; se usa para buscar y exportar. */
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
}

interface Props<T> {
  title: string;
  rows: T[] | undefined;
  columns: Column<T>[];
  rowKey: (row: T) => string;
  actions?: (row: T) => ReactNode;
  toolbar?: ReactNode;
  loading?: boolean;
  error?: string;
  empty?: string;
}

const csv = (value: string | number) => {
  const text = String(value);
  // Evita que la planilla interprete como fórmula un texto escrito por un cliente.
  return `"${(/^[=+\-@]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};

export default function DataTable<T>({ title, rows = [], columns, rowKey, actions, toolbar, loading, error, empty = 'No se encontraron registros' }: Props<T>) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const phone = useIsPhone();
  const term = search.trim().toLowerCase();
  const filtered = term ? rows.filter((row) => columns.some((c) => String(c.value(row)).toLowerCase().includes(term))) : rows;
  const current = Math.min(page, Math.max(0, Math.ceil(filtered.length / pageSize) - 1));

  const exportCsv = () => {
    const lines = [columns.map((c) => csv(c.title)), ...filtered.map((row) => columns.map((c) => csv(c.value(row))))];
    const blob = new Blob([`\uFEFF${lines.map((l) => l.join(',')).join('\n')}`], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.toLowerCase().replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A' }}>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <TextField
            size="small"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
          />
          <Tooltip title="Exportar a CSV">
            <span>
              <IconButton onClick={exportCsv} color="primary" size="small" disabled={!filtered.length} aria-label="Exportar a CSV">
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          {toolbar}
        </Box>
      </Box>
      {loading || error ? (
        <Box px={2}>
          <Loading error={error} />
        </Box>
      ) : !filtered.length ? (
        <Typography sx={{ p: 5, textAlign: 'center', color: '#64748B' }}>{empty}</Typography>
      ) : phone ? (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {filtered.slice(current * pageSize, (current + 1) * pageSize).map((row) => (
            <Box component="li" key={rowKey(row)} sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              {columns.map((c) => (
                <Box key={c.title} display="flex" justifyContent="space-between" alignItems="center" gap={2} py={0.25}>
                  <Typography variant="body2" color="text.secondary">{c.title}</Typography>
                  <Box sx={{ minWidth: 0, textAlign: 'right', overflowWrap: 'anywhere' }}>{c.render ? c.render(row) : c.value(row)}</Box>
                </Box>
              ))}
              {actions && <Box display="flex" justifyContent="flex-end" gap={1} mt={1}>{actions(row)}</Box>}
            </Box>
          ))}
        </Box>
      ) : (
        <TableContainer>
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: '#F8FAFC' }}>
              <TableRow>
                {columns.map((c) => (
                  <TableCell key={c.title} sx={{ fontWeight: 700 }}>{c.title}</TableCell>
                ))}
                {actions && <TableCell align="right" sx={{ fontWeight: 700 }}>ACCIONES</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.slice(current * pageSize, (current + 1) * pageSize).map((row) => (
                <TableRow key={rowKey(row)} hover>
                  {columns.map((c) => (
                    <TableCell key={c.title}>{c.render ? c.render(row) : c.value(row)}</TableCell>
                  ))}
                  {actions && (
                    <TableCell align="right">
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>{actions(row)}</Box>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <TablePagination
        component="div"
        rowsPerPageOptions={[5, 10, 25]}
        count={filtered.length}
        rowsPerPage={pageSize}
        page={current}
        onPageChange={(_, next) => setPage(next)}
        onRowsPerPageChange={(e) => (setPageSize(Number(e.target.value)), setPage(0))}
        labelRowsPerPage={phone ? 'Filas' : 'Filas por página:'}
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
      />
    </Paper>
  );
}
