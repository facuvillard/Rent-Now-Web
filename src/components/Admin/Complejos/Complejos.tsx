import { useState } from 'react';
import { Box, Button, IconButton, Stack, Switch, Tooltip, Typography } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getAllComplexes, setComplexEnabled, type Complex } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import Modal from 'components/utils/Dialog/Dialog';
import MapView from 'components/utils/MapView';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { address } from 'utils/format';

function Detail({ complex: c }: { complex: Complex }) {
  const rows = [
    ['Dirección', address(c)], ['Provincia', c.province], ['Teléfono', c.phone], ['Email', c.email],
    ['Facebook', c.facebook], ['Instagram', c.instagram], ['Twitter / X', c.twitter], ['Deportes', c.spaceTypes.join(', ')],
  ];
  return (
    <Stack spacing={2}>
      <Box>
        {rows.map(([label, value]) => (
          <Typography key={label} variant="body2"><strong>{label}:</strong> {value || '-'}</Typography>
        ))}
      </Box>
      {c.latitude != null && c.longitude != null && <MapView position={{ lat: c.latitude, lng: c.longitude }} />}
      <Box display="flex" flexWrap="wrap" gap={1}>
        {c.photos.map((url, i) => (
          <Box component="img" key={url} src={url} alt={`Foto ${i + 1}`} sx={{ width: 180, height: 130, objectFit: 'cover', borderRadius: 2 }} />
        ))}
      </Box>
    </Stack>
  );
}

export default function AdminComplejos() {
  const { data, setData, loading, error } = useLoad(getAllComplexes, []);
  const [viewing, setViewing] = useState<Complex>();
  const [toggling, setToggling] = useState<Complex>();
  const [busy, setBusy] = useState(false);
  const alert = useAlert();

  // El interruptor muestra siempre lo que confirmó el servidor.
  const confirm = async () => {
    const complex = toggling!;
    setBusy(true);
    try {
      const saved = await setComplexEnabled(complex.id, !complex.enabled);
      setData((list) => list?.map((c) => (c.id === saved.id ? saved : c)));
      alert.success(`El complejo quedó ${saved.enabled ? 'habilitado' : 'deshabilitado'}.`);
    } catch (e) {
      alert.fail(e);
    } finally {
      setBusy(false);
      setToggling(undefined);
    }
  };

  return (
    <Box sx={{ py: 2 }}>
      <DataTable
        title="Gestión de Complejos Deportivos"
        rows={data}
        loading={loading}
        error={error}
        rowKey={(c) => c.id}
        columns={[
          { title: 'NOMBRE', value: (c) => c.name },
          { title: 'CIUDAD', value: (c) => [c.city, c.province].filter(Boolean).join(', ') || '-' },
          { title: 'TELÉFONO', value: (c) => c.phone || '-' },
          {
            title: 'HABILITADO',
            value: (c) => (c.enabled ? 'ACTIVO' : 'INACTIVO'),
            render: (c) => <Switch checked={c.enabled} onChange={() => setToggling(c)} inputProps={{ 'aria-label': `Habilitar ${c.name}` }} />,
          },
        ]}
        actions={(c) => (
          <Tooltip title="Ver detalles del complejo">
            <IconButton size="small" aria-label={`Ver ${c.name}`} onClick={() => setViewing(c)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      />
      <Modal title={viewing?.name ?? ''} open={!!viewing} setOpen={() => setViewing(undefined)} size="md">
        {viewing && <Detail complex={viewing} />}
      </Modal>
      <Modal title={`¿${toggling?.enabled ? 'Deshabilitar' : 'Habilitar'} "${toggling?.name ?? ''}"?`} open={!!toggling} setOpen={() => setToggling(undefined)}>
        <Typography mb={3}>
          {toggling?.enabled ? 'No va a aparecer en las búsquedas ni recibir reservas.' : 'Va a poder operar y recibir reservas.'}
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button color="inherit" onClick={() => setToggling(undefined)}>Cancelar</Button>
          <Button variant="contained" disabled={busy} onClick={confirm}>Confirmar</Button>
        </Stack>
      </Modal>
      {alert.node}
    </Box>
  );
}
