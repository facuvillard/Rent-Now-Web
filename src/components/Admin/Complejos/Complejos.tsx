import { useState } from 'react';
import { Box, Button, DialogActions, DialogContent, Switch, Typography } from '@mui/material';
import { getAllComplexes, setComplexEnabled, type Complex } from 'api';
import DataTable from 'components/utils/DataTable/DataTable';
import Modal from 'components/utils/Dialog/Dialog';
import { useAlert } from 'components/utils/useAlert';
import { useLoad } from 'components/utils/useLoad';
import { sportName } from 'constants/spaces';
import { address } from 'utils/format';

function Detail({ complex: c }: { complex: Complex }) {
  const lines = [address(c), c.province, c.phone && `Tel. ${c.phone}`, c.spaceTypes.map(sportName).join(', ')];
  return (
    <DialogContent>
      {lines.filter(Boolean).map((line) => <Typography key={line}>{line}</Typography>)}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 1, mt: 2 }}>
        {c.photos.map((url, i) => (
          <Box component="img" key={url} src={url} alt={`Foto ${i + 1}`} sx={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 1 }} />
        ))}
      </Box>
    </DialogContent>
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
    <>
      <DataTable
        title="Complejos"
        rows={data}
        loading={loading}
        error={error}
        rowKey={(c) => c.id}
        columns={[
          { title: 'Nombre', value: (c) => c.name },
          { title: 'Ciudad', value: (c) => [c.city, c.province].filter(Boolean).join(', ') || '-' },
          { title: 'Teléfono', value: (c) => c.phone || '-' },
          {
            title: 'Habilitado',
            value: (c) => (c.enabled ? 'Sí' : 'No'),
            render: (c) => <Switch checked={c.enabled} onChange={() => setToggling(c)} slotProps={{ input: { 'aria-label': `Habilitar ${c.name}` } }} />,
          },
        ]}
        actions={(c) => <Button aria-label={`Ver ${c.name}`} onClick={() => setViewing(c)}>Ver</Button>}
      />
      <Modal title={viewing?.name ?? ''} open={!!viewing} onClose={() => setViewing(undefined)}>
        {viewing && <Detail complex={viewing} />}
      </Modal>
      <Modal title={`¿${toggling?.enabled ? 'Deshabilitar' : 'Habilitar'} ${toggling?.name ?? ''}?`} open={!!toggling} onClose={() => setToggling(undefined)}>
        <DialogContent>{toggling?.enabled ? 'No va a aparecer en las búsquedas ni recibir reservas.' : 'Va a aparecer en la web y recibir reservas.'}</DialogContent>
        <DialogActions>
          <Button onClick={() => setToggling(undefined)}>Volver</Button>
          <Button variant="contained" disabled={busy} onClick={confirm}>Confirmar</Button>
        </DialogActions>
      </Modal>
      {alert.node}
    </>
  );
}
