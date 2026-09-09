import React, { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  CircularProgress,
  InputAdornment,
  Button,
  Chip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import moment from 'moment';

/**
 * Universal Modern DataTable Component
 * Drop-in, reliable replacement for deprecated material-table.
 */
export default function DataTable({
  title = '',
  columns = [],
  data = [],
  actions = [],
  isLoading = false,
  options = {},
  localization = {},
  detailPanel,
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(options.pageSize || 10);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRows, setExpandedRows] = useState({});

  // Helper to extract nested field e.g. "cliente.apellido" or "usuarios[0].nombre"
  const getFieldValue = (obj, path) => {
    if (!obj || !path) return '';
    try {
      const parts = path.replace(/\[(\w+)\]/g, '.$1').replace(/^\./, '').split('.');
      return parts.reduce((prev, curr) => (prev ? prev[curr] : undefined), obj);
    } catch {
      return '';
    }
  };

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;
    const term = searchTerm.toLowerCase();

    return data.filter((row) => {
      return columns.some((col) => {
        let val = '';
        if (col.field) {
          val = getFieldValue(row, col.field);
        }
        if (val === undefined || val === null) val = '';
        return String(val).toLowerCase().includes(term);
      });
    });
  }, [data, columns, searchTerm]);

  // Paginated rows
  const paginatedRows = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // CSV Export
  const handleExportCSV = () => {
    if (!filteredData.length) return;
    const headers = columns.map((c) => c.title || c.field).filter(Boolean);
    const rows = filteredData.map((row) =>
      columns
        .map((c) => {
          let val = c.field ? getFieldValue(row, c.field) : '';
          if (val instanceof Date) val = moment(val).format('YYYY-MM-DD HH:mm');
          return `"${String(val || '').replace(/"/g, '""')}"`;
        })
        .join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${(title || 'export').toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Separate free actions from row actions
  const freeActions = actions.filter((a) => typeof a === 'object' && a.isFreeAction);

  const toggleExpand = (rowId) => {
    setExpandedRows((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #E2E8F0',
        overflow: 'hidden',
        width: '100%',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Header bar: Title, Search, Actions */}
      <Box
        sx={{
          p: 2.5,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          borderBottom: '1px solid #F1F5F9',
        }}
      >
        {title && (
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A' }}>
            {title}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: { xs: '100%', sm: 'auto' } }}>
          <TextField
            size="small"
            placeholder={localization?.toolbar?.searchPlaceholder || 'Buscar...'}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: '#94A3B8' }} />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: { xs: '100%', sm: 240 } }}
          />

          {options.exportButton && (
            <Tooltip title="Exportar a CSV">
              <IconButton onClick={handleExportCSV} color="primary" size="small" sx={{ border: '1px solid #E2E8F0', p: 1 }}>
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}

          {freeActions.map((action, idx) => (
            <Button
              key={idx}
              variant="contained"
              color="primary"
              size="small"
              onClick={action.onClick}
              sx={{ whiteSpace: 'nowrap' }}
            >
              {action.tooltip}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Table Content */}
      <TableContainer sx={{ minHeight: 200, position: 'relative' }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 6 }}>
            <CircularProgress color="primary" />
          </Box>
        ) : filteredData.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant="body1" sx={{ color: '#64748B', fontWeight: 500 }}>
              {localization?.body?.emptyDataSourceMessage || 'No se encontraron registros'}
            </Typography>
          </Box>
        ) : (
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: '#F8FAFC' }}>
              <TableRow>
                {detailPanel && <TableCell sx={{ width: 50 }} />}
                {columns.map((col, idx) => (
                  <TableCell
                    key={idx}
                    sx={{
                      fontWeight: 700,
                      color: '#475569',
                      fontSize: '0.85rem',
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                      borderBottom: '1px solid #E2E8F0',
                    }}
                  >
                    {col.title}
                  </TableCell>
                ))}
                {actions.length > 0 && (
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                      color: '#475569',
                      fontSize: '0.85rem',
                      letterSpacing: '0.03em',
                      borderBottom: '1px solid #E2E8F0',
                    }}
                  >
                    {localization?.header?.actions || 'ACCIONES'}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedRows.map((row, rowIdx) => {
                const rowKey = row.id || rowIdx;
                const isExpanded = !!expandedRows[rowKey];

                return (
                  <React.Fragment key={rowKey}>
                    <TableRow
                      hover
                      sx={{
                        '&:nth-of-type(even)': { backgroundColor: '#FBFDFF' },
                        transition: 'background-color 0.15s ease',
                      }}
                    >
                      {detailPanel && (
                        <TableCell sx={{ width: 50, py: 1.5 }}>
                          <Button
                            size="small"
                            variant="text"
                            onClick={() => toggleExpand(rowKey)}
                            sx={{ minWidth: 30, fontSize: '0.75rem', p: 0.5 }}
                          >
                            {isExpanded ? '▲' : '▼'}
                          </Button>
                        </TableCell>
                      )}

                      {columns.map((col, colIdx) => {
                        let cellContent = null;

                        if (col.render) {
                          cellContent = col.render(row, 'row');
                        } else if (col.field) {
                          const val = getFieldValue(row, col.field);

                          if (col.type === 'datetime' || col.type === 'date') {
                            cellContent = val
                              ? moment(val instanceof Date ? val : (val?.toDate ? val.toDate() : val)).format(
                                  'DD/MM/YYYY HH:mm'
                                )
                              : '-';
                          } else if (col.type === 'boolean') {
                            cellContent = (
                              <Chip
                                size="small"
                                label={val ? 'Sí' : 'No'}
                                color={val ? 'success' : 'default'}
                                variant="outlined"
                              />
                            );
                          } else {
                            cellContent = val !== undefined && val !== null ? String(val) : '-';
                          }
                        }

                        return (
                          <TableCell key={colIdx} sx={{ py: 1.5, fontSize: '0.9rem', color: '#1E293B' }}>
                            {cellContent}
                          </TableCell>
                        );
                      })}

                      {/* Row Actions */}
                      {actions.length > 0 && (
                        <TableCell align="right" sx={{ py: 1.5 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                            {actions
                              .filter((a) => !a.isFreeAction)
                              .map((actionItem, actIdx) => {
                                const action =
                                  typeof actionItem === 'function' ? actionItem(row) : actionItem;

                                if (!action) return null;

                                if (typeof action.icon === 'function') {
                                  return (
                                    <Tooltip key={actIdx} title={action.tooltip || ''}>
                                      <span>{action.icon()}</span>
                                    </Tooltip>
                                  );
                                }

                                return (
                                  <Tooltip key={actIdx} title={action.tooltip || ''}>
                                    <span>
                                      <IconButton
                                        size="small"
                                        disabled={action.disabled}
                                        onClick={(e) => action.onClick(e, row)}
                                        sx={{
                                          color: action.color || '#475569',
                                          '&:hover': { backgroundColor: '#F1F5F9' },
                                        }}
                                      >
                                        {typeof action.icon === 'string' ? (
                                          <span className="material-icons" style={{ fontSize: 20 }}>
                                            {action.icon}
                                          </span>
                                        ) : (
                                          action.icon
                                        )}
                                      </IconButton>
                                    </span>
                                  </Tooltip>
                                );
                              })}
                          </Box>
                        </TableCell>
                      )}
                    </TableRow>

                    {/* Detail panel expansion */}
                    {isExpanded && detailPanel && (
                      <TableRow sx={{ backgroundColor: '#F8FAFC' }}>
                        <TableCell colSpan={columns.length + (actions.length > 0 ? 2 : 1)} sx={{ p: 2 }}>
                          {typeof detailPanel === 'function'
                            ? detailPanel(row)
                            : Array.isArray(detailPanel) && detailPanel[0]?.render
                            ? detailPanel[0].render(row)
                            : null}
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* Pagination */}
      {filteredData.length > 0 && (
        <TablePagination
          rowsPerPageOptions={options.pageSizeOptions || [5, 10, 25]}
          component="div"
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Filas por página:"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
          sx={{ borderTop: '1px solid #F1F5F9' }}
        />
      )}
    </Paper>
  );
}
