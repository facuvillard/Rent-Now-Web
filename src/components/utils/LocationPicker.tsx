import { useState } from 'react';
import { Alert, Box, Button } from '@mui/material';
import L from 'leaflet';
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import shadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

export type Point = { latitude: number; longitude: number };

const CORDOBA: [number, number] = [-31.4167, -64.1833];
// El servidor público de OpenStreetMap es solo para poco tráfico.
const TILES = import.meta.env.VITE_MAP_TILES_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const PIN = L.icon({ iconUrl: icon, iconRetinaUrl: iconRetina, shadowUrl: shadow, iconSize: [25, 41], iconAnchor: [12, 41] });

function Pin({ value, onChange }: { value?: Point; onChange: (point: Point) => void }) {
  const set = ({ lat, lng }: L.LatLng) => onChange({ latitude: +lat.toFixed(6), longitude: +lng.toFixed(6) });
  useMapEvents({ click: (e) => set(e.latlng.wrap()) });
  if (!value) return null;
  return (
    <Marker
      position={[value.latitude, value.longitude]}
      icon={PIN}
      draggable
      eventHandlers={{ dragend: (e) => set((e.target as L.Marker).getLatLng().wrap()) }}
    />
  );
}

export default function LocationPicker({ value, onChange }: { value?: Point; onChange: (point: Point) => void }) {
  const [map, setMap] = useState<L.Map | null>(null);
  const [error, setError] = useState('');

  const locate = () => {
    setError('');
    const failed = () => setError('No pudimos obtener tu ubicación. Tocá el mapa para marcar el complejo.');
    if (!navigator.geolocation) return failed();
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      onChange({ latitude: +coords.latitude.toFixed(6), longitude: +coords.longitude.toFixed(6) });
      map?.setView([coords.latitude, coords.longitude], 16);
    }, failed);
  };

  return (
    <Box>
      <Box sx={{ height: 280, borderRadius: 1, overflow: 'hidden', isolation: 'isolate', '& .leaflet-container': { height: '100%' } }}>
        <MapContainer ref={setMap} center={value ? [value.latitude, value.longitude] : CORDOBA} zoom={value ? 16 : 12} scrollWheelZoom={false}>
          <TileLayer url={TILES} attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' />
          <Pin value={value} onChange={onChange} />
        </MapContainer>
      </Box>
      <Button type="button" onClick={locate} sx={{ mt: 1, minHeight: 44 }}>Usar mi ubicación</Button>
      {error && <Alert severity="info">{error}</Alert>}
    </Box>
  );
}
