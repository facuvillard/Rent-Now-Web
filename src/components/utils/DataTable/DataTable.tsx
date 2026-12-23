import { Fragment, useState, type ReactNode } from 'react';
import {
  Box, Card, IconButton, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow,
  TextField, Tooltip, Typography,
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SearchIcon from '@mui/icons-material/Search';
import Loading from '../Loading';
import PageHeader from '../PageHeader';
import { useIsPhone } from '../useIsPhone';

export interface Column<T> {
  title: string;
  /** Texto de la celda; se usa para buscar y exportar. */
  value: (row: T) => string | number;
  /** Control de la fila; en el teléfono va a la derecha. */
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

const PAGE = 25;

const csv = (value: string | number) => {
  const text = String(value);
  // Evita que la planilla interprete como fórmula un texto escrito por un cliente.
  return `"${(/^[=+\-@]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};

export default function DataTable<T>({ title, rows = [], columns, rowKey, actions, toolbar, loading, error, empty = 'No hay resultados' }: Props<T>) {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const phone = useIsPhone();
  const term = search.trim().toLowerCase();
  const filtered = term ? rows.filter((row) => columns.some((c) => String(c.value(row)).toLowerCase().includes(term))) : rows;
  const current = Math.min(page, Math.max(0, Math.ceil(filtered.length / PAGE) - 1));

  const exportCsv = () => {
    const lines = [columns.map((c) => csv(c.title)), ...filtered.map((row) => columns.map((c) => csv(c.value(row))))];
    const blob = new Blob([`\uFEFF${lines.map((l) => l.join(',')).join('\n')}`], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.toLowerCase().replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const visible = filtered.slice(current * PAGE, (current + 1) * PAGE);
  const [main, ...rest] = columns;

  return (
    <>
      <PageHeader title={title} action={toolbar} />
      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <TextField
          size="small"
          placeholder="Buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flexGrow: 1, maxWidth: 360, '& .MuiInputBase-root': { bgcolor: 'background.paper', minHeight: 44 } }}
          slotProps={{ htmlInput: { 'aria-label': 'Buscar' }, input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> } }}
        />
        <Tooltip title="Descargar planilla (CSV)">
          <span>
            <IconButton onClick={exportCsv} disabled={!filtered.length} aria-label="Descargar planilla (CSV)"><FileDownloadIcon /></IconButton>
          </span>
        </Tooltip>
      </Box>
      {loading || error ? (
        <Loading error={error} />
      ) : !filtered.length ? (
        <Typography sx={{ py: 4 }}>{empty}</Typography>
      ) : (
        <Card>
          {phone ? (
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {visible.map((row) => (
                <Box component="li" key={rowKey(row)} sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2, '& + li': { borderTop: '1px solid', borderColor: 'divider' } }}>
                  <Box sx={{ minWidth: 0, flexGrow: 1, overflowWrap: 'anywhere' }}>
                    <Typography variant="h3" component="p">{main.value(row)}</Typography>
                    {rest.filter((c) => !c.render && c.value(row) !== '-').map((c) => (
                      <Typography key={c.title} variant="body2" sx={{ color: 'text.secondary' }}>{c.value(row)}</Typography>
                    ))}
                  </Box>
                  {actions?.(row)}
                  {rest.filter((c) => c.render).map((c) => <Fragment key={c.title}>{c.render!(row)}</Fragment>)}
                </Box>
              ))}
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    {columns.map((c) => <TableCell key={c.title} sx={{ fontWeight: 700 }}>{c.title}</TableCell>)}
                    {actions && <TableCell />}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visible.map((row) => (
                    <TableRow key={rowKey(row)}>
                      {columns.map((c) => <TableCell key={c.title} sx={{ fontSize: '1rem' }}>{c.render ? c.render(row) : c.value(row)}</TableCell>)}
                      {actions && <TableCell align="right">{actions(row)}</TableCell>}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          {filtered.length > PAGE && (
            <TablePagination component="div" rowsPerPageOptions={[]} count={filtered.length} rowsPerPage={PAGE} page={current} onPageChange={(_, next) => setPage(next)} />
          )}
        </Card>
      )}
    </>
  );
}
