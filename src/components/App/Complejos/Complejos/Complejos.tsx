import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Box, Button, Grid, InputAdornment, Paper, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import { getMyComplexes } from 'api';
import Loading from 'components/utils/Loading';
import { useLoad } from 'components/utils/useLoad';
import * as Routes from 'constants/routes';
import CardComplejo from './CardComplejo';

export default function Complejos() {
  const { data: complexes, loading, error } = useLoad(getMyComplexes, []);
  const [search, setSearch] = useState('');

  if (loading || error || !complexes) return <Loading error={error} />;

  const term = search.trim().toLowerCase();
  const filtered = complexes.filter((c) => [c.name, c.street, c.city].some((v) => v?.toLowerCase().includes(term)));
  const newButton = (label: string) => (
    <Button component={Link} to={Routes.REGISTRAR_COMPLEJO} variant="contained" startIcon={<AddIcon />}>
      {label}
    </Button>
  );

  if (!complexes.length) {
    return (
      <Paper elevation={0} sx={{ p: 6, textAlign: 'center', border: '1px solid #E2E8F0', borderRadius: 3 }}>
        <SportsSoccerIcon sx={{ fontSize: 64, color: '#F59E0B', mb: 2 }} />
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>No tienes complejos registrados</Typography>
        <Typography sx={{ color: '#64748B', mb: 3 }}>Registra tu primer complejo deportivo para comenzar a gestionar canchas, reservas y calendarios.</Typography>
        {newButton('Registrar mi primer complejo')}
      </Paper>
    );
  }

  return (
    <Box sx={{ pb: 8 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <TextField
          size="small"
          placeholder="Buscar complejo por nombre o ciudad..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
        />
        {newButton('Nuevo Complejo')}
      </Box>
      {!filtered.length ? (
        <Alert severity="info">No se encontraron complejos que coincidan con "<strong>{search}</strong>".</Alert>
      ) : (
        <Grid container spacing={3}>
          {filtered.map((c) => (
            <Grid item key={c.id} xs={12} sm={6} md={4}>
              <CardComplejo complejo={c} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
