import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Paper, Step, StepLabel, Stepper, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { createComplex, errorMessage, type ComplexInput } from 'api';
import PhotosField from 'components/utils/PhotosField';
import WeeklyScheduleEditor, { defaultSchedules } from 'components/utils/Schedule/WeeklyScheduleEditor';
import { AddressFields, BasicFields, basicError, locationError } from '../ComplexFields';
import RegisterSuccessComplejo from './RegisterSuccessComplejo';

const STEPS = ['Datos básicos', 'Fotos', 'Ubicación', 'Horarios'];

export default function RegisterComplejo() {
  const [step, setStep] = useState(0);
  const [value, setValue] = useState<ComplexInput>({ name: '', phone: '', email: '', photos: [], schedules: defaultSchedules() });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState('');
  const change = (part: Partial<ComplexInput>) => setValue((v) => ({ ...v, ...part }));

  if (created) return <RegisterSuccessComplejo name={created} />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const problem = step === 0 ? basicError(value) : step === 2 ? locationError(value) : '';
    setError(problem);
    if (problem) return;
    if (step < STEPS.length - 1) return setStep(step + 1);
    setBusy(true);
    try {
      setCreated((await createComplex(value)).name);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ maxWidth: 900, mx: 'auto', border: '1px solid #E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid #E2E8F0', bgcolor: '#F8FAFC' }}>
        <Stepper activeStep={step} alternativeLabel>
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      <Box component="form" noValidate onSubmit={submit} sx={{ p: 3 }}>
        <Typography variant="h5" align="center" sx={{ fontWeight: 700, mb: 3 }}>
          {['Datos Básicos del Complejo', 'Fotos del Complejo', 'Ubicación Geográfica', 'Días y Horarios de Atención'][step]}
        </Typography>
        {step === 0 && <BasicFields value={value} onChange={change} />}
        {step === 1 && <PhotosField value={value.photos ?? []} max={5} onChange={(photos) => change({ photos })} />}
        {step === 2 && <AddressFields value={value} onChange={change} />}
        {step === 3 && <WeeklyScheduleEditor value={defaultSchedules(value.schedules)} onChange={(schedules) => change({ schedules })} />}
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button variant="outlined" color="secondary" startIcon={<ArrowBackIcon />} disabled={step === 0 || busy} onClick={() => (setError(''), setStep(step - 1))}>
            Volver
          </Button>
          <Button type="submit" variant="contained" disabled={busy} endIcon={<ArrowForwardIcon />}>
            {step === STEPS.length - 1 ? 'Finalizar Registro' : 'Siguiente'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
