import React, { useState, useEffect, useRef } from 'react';
import firebase from 'firebase';
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Grid,
  Paper,
  IconButton,
  Alert,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export const ImageUploader = React.memo(function ({ maxFiles = 5, url = 'complejos', getUrls }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [uploadedUrls, setUploadedUrls] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleFilesAdded = (filesList) => {
    setErrorMessage('');
    const newFiles = Array.from(filesList).filter((f) =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(f.type)
    );

    if (newFiles.length === 0) {
      setErrorMessage('Por favor selecciona únicamente archivos de imagen (.jpg, .png, .webp)');
      return;
    }

    const combined = [...selectedFiles, ...newFiles].slice(0, maxFiles);
    setSelectedFiles(combined);

    const previews = combined.map((f) => URL.createObjectURL(f));
    setPreviewUrls(previews);
  };

  const handleRemoveFile = (indexToRemove) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setPreviewUrls((prev) => {
      URL.revokeObjectURL(prev[indexToRemove]);
      return prev.filter((_, idx) => idx !== indexToRemove);
    });
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;
    setUploading(true);
    setErrorMessage('');

    try {
      const uploadPromises = selectedFiles.map(async (file, index) => {
        const uniqueName = `${Date.now()}_${index}_${file.name.replace(/\s+/g, '_')}`;
        const storageRef = firebase.storage().ref().child(`${url}/${uniqueName}`);
        const snapshot = await storageRef.put(file);
        setUploadProgress((prev) => prev + 1);
        return await snapshot.ref.getDownloadURL();
      });

      const urls = await Promise.all(uploadPromises);
      setUploadedUrls(urls);
      setUploaded(true);
      setUploading(false);
      getUrls(urls);
    } catch (err) {
      console.error('Error uploading images:', err);
      setErrorMessage('Ocurrió un error al subir las imágenes. Intenta nuevamente.');
      setUploading(false);
    }
  };

  if (uploading) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <CircularProgress size={48} color="primary" sx={{ mb: 2 }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Subiendo {uploadProgress} de {selectedFiles.length} imágenes...
        </Typography>
      </Box>
    );
  }

  if (uploaded) {
    return (
      <Box sx={{ textAlign: 'center', py: 5 }}>
        <CheckCircleIcon sx={{ fontSize: 56, color: '#10B981', mb: 1.5 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A' }}>
          ¡{uploadedUrls.length} imágenes subidas con éxito!
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
          Las fotos han sido cargadas correctamente a tu complejo.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', my: 2 }}>
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      {/* Drag and Drop Zone */}
      <Paper
        elevation={0}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files) {
            handleFilesAdded(e.dataTransfer.files);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        sx={{
          p: 4,
          textAlign: 'center',
          borderRadius: 3,
          border: '2px dashed #CBD5E1',
          backgroundColor: '#F8FAFC',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: '#F59E0B',
            backgroundColor: '#FFFDF5',
          },
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png, image/jpeg, image/webp"
          style={{ display: 'none' }}
          onChange={(e) => {
            if (e.target.files) {
              handleFilesAdded(e.target.files);
            }
          }}
        />
        <CloudUploadIcon sx={{ fontSize: 48, color: '#94A3B8', mb: 1.5 }} />
        <Typography variant="body1" sx={{ fontWeight: 600, color: '#1E293B' }}>
          Arrastra y suelta tus fotos aquí, o haz clic para explorar
        </Typography>
        <Typography variant="caption" sx={{ color: '#64748B' }}>
          Formatos admitidos: PNG, JPG, WEBP (Hasta {maxFiles} fotos)
        </Typography>
      </Paper>

      {/* Previews Grid */}
      {previewUrls.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#334155' }}>
            Fotos seleccionadas ({previewUrls.length}/{maxFiles}):
          </Typography>

          <Grid container spacing={2}>
            {previewUrls.map((preview, idx) => (
              <Grid item xs={6} sm={4} md={3} key={idx}>
                <Paper
                  elevation={0}
                  sx={{
                    position: 'relative',
                    borderRadius: 2,
                    overflow: 'hidden',
                    height: 120,
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <img
                    src={preview}
                    alt={`Preview ${idx}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(idx);
                    }}
                    sx={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      color: '#FFF',
                      '&:hover': { backgroundColor: 'rgba(239, 68, 68, 0.9)' },
                    }}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleUpload}
            sx={{ mt: 3, py: 1.2, fontWeight: 700 }}
          >
            Subir {selectedFiles.length} {selectedFiles.length === 1 ? 'imagen' : 'imágenes'}
          </Button>
        </Box>
      )}
    </Box>
  );
});

export default ImageUploader;
