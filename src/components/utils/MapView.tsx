import { Alert, Box } from '@mui/material';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { DEFAULT_CENTER, MAPS_KEY } from 'constants/maps';

type Position = { lat: number; lng: number };

interface Props {
  position: Position | null;
  onPick?: (position: Position) => void;
  height?: number;
}

function Map({ position, onPick, height }: Required<Pick<Props, 'position' | 'height'>> & Pick<Props, 'onPick'>) {
  const { isLoaded, loadError } = useJsApiLoader({ googleMapsApiKey: MAPS_KEY });
  if (loadError) return <Alert severity="warning">No se pudo cargar el mapa.</Alert>;
  if (!isLoaded) return <Box sx={{ height }} />;
  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height, borderRadius: 12 }}
      center={position ?? DEFAULT_CENTER}
      zoom={position ? 16 : 13}
      onClick={(e) => e.latLng && onPick?.({ lat: e.latLng.lat(), lng: e.latLng.lng() })}
    >
      {position && <Marker position={position} />}
    </GoogleMap>
  );
}

export default function MapView({ position, onPick, height = 280 }: Props) {
  if (!MAPS_KEY) return <Alert severity="info">El mapa no está configurado (falta VITE_GOOGLE_MAPS_KEY).</Alert>;
  return <Map position={position} onPick={onPick} height={height} />;
}
