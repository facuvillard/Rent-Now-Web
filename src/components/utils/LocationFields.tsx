import { useEffect, useState } from 'react';
import { Autocomplete, MenuItem, TextField } from '@mui/material';
import { getCities, getProvinces, type Province } from 'api/geo';

interface Props {
  province: string;
  city: string;
  onChange: (province: string, city: string) => void;
}

/** Si el servicio de ubicaciones falla, la ciudad se puede escribir a mano. */
export default function LocationFields({ province, city, onChange }: Props) {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [cities, setCities] = useState<string[]>([]);

  useEffect(() => {
    getProvinces().then(setProvinces, () => setProvinces([]));
  }, []);

  const search = (value: string) => {
    onChange(province, value);
    if (value.length >= 3 && province) getCities(province, value).then(setCities, () => setCities([]));
  };

  const options = provinces.map((p) => p.nombre);
  if (province && !options.includes(province)) options.push(province);

  return (
    <>
      <TextField select fullWidth required margin="normal" label="Provincia" value={province} onChange={(e) => onChange(e.target.value, '')}>
        {options.map((name) => (
          <MenuItem key={name} value={name}>
            {name}
          </MenuItem>
        ))}
      </TextField>
      <Autocomplete
        freeSolo
        disabled={!province}
        options={cities}
        inputValue={city}
        onInputChange={(_, value, reason) => reason !== 'reset' && search(value)}
        onChange={(_, value) => onChange(province, value ?? '')}
        renderInput={(params) => <TextField {...params} margin="normal" required label="Ciudad" />}
      />
    </>
  );
}
