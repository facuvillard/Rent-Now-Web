import { useState } from 'react';
import { Alert, Box, Button, CircularProgress, IconButton, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import { errorMessage, uploadPhoto } from 'api';

const TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 5 * 1024 * 1024;

interface Props {
  value: string[];
  onChange: (urls: string[]) => void;
  max: number;
}

/** Sube cada foto apenas se elige. Si una falla avisa y conserva las que ya subieron. */
export default function PhotosField({ value, onChange, max }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const add = async (files: File[]) => {
    setError('');
    if (!files.length) return;
    if (files.some((f) => !TYPES.includes(f.type))) return setError('Solo se admiten imágenes JPG, PNG o WebP.');
    if (files.some((f) => f.size > MAX_BYTES)) return setError('Cada foto puede pesar hasta 5 MB.');
    setUploading(true);
    const uploaded: string[] = [];
    try {
      for (const file of files.slice(0, max - value.length)) uploaded.push(await uploadPhoto(file));
    } catch (e) {
      setError(`No se pudo subir la foto: ${errorMessage(e)}`);
    } finally {
      setUploading(false);
      if (uploaded.length) onChange([...value, ...uploaded]);
    }
  };

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 1.5, mb: value.length ? 2 : 0 }}>
        {value.map((url, i) => (
            <Box key={url} sx={{ position: 'relative' }}>
              <Box component="a" href={url} target="_blank" rel="noopener noreferrer">
                <Box component="img" src={url} alt={`Foto ${i + 1}`} sx={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 1 }} />
              </Box>
              <IconButton size="small" aria-label={`Eliminar foto ${i + 1}`} onClick={() => onChange(value.filter((u) => u !== url))} sx={{ position: 'absolute', top: 6, right: 6, bgcolor: 'background.paper' }}>
                <DeleteIcon fontSize="small" color="error" />
              </IconButton>
            </Box>
        ))}
      </Box>
      {value.length < max ? (
        <Button component="label" variant="outlined" disabled={uploading} startIcon={uploading ? <CircularProgress size={18} /> : <CloudUploadIcon />}>
          {uploading ? 'Subiendo…' : 'Agregar fotos'}
          <input
            hidden
            type="file"
            multiple={max > 1}
            accept={TYPES.join(',')}
            data-testid="photo-input"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = '';
              void add(files);
            }}
          />
        </Button>
      ) : (
        <Typography variant="body2" sx={{
          color: "text.secondary"
        }}>
          Llegaste al máximo de {max} foto{max > 1 ? 's' : ''}. Eliminá una para subir otra.
        </Typography>
      )}
    </Box>
  );
}
