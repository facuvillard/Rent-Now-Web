import React from "react";
import {
  RadioGroup,
  FormControlLabel,
  Grid,
  Typography,
  Button,
  Radio,
  TextField,
  Box,
} from "@mui/material";
import { Formik, Field, Form } from "formik";

const DeleteComplejoModal = ({ text, setOpen, deleteHandler }) => {
  return (
    <Box sx={{ width: "100%", p: 1 }}>
      <Formik
        initialValues={{
          motivo: "Cierre de Complejo",
          descripcion: "",
        }}
        onSubmit={async (values) => {
          deleteHandler(values);
          setOpen(false);
        }}
      >
        {({ values, handleChange }) => (
          <Form>
            <Typography variant="body1" sx={{ color: "#334155", mb: 2 }}>
              {text}
            </Typography>

            <RadioGroup
              name="motivo"
              value={values.motivo}
              onChange={handleChange}
              sx={{ mb: 3 }}
            >
              <FormControlLabel
                value="Cierre de Complejo"
                control={<Radio color="primary" />}
                label="Cierre del complejo"
              />
              <FormControlLabel
                value="Cambio de direccion"
                control={<Radio color="primary" />}
                label="Cambio de dirección del complejo"
              />
              <FormControlLabel
                value="La aplicacion no es lo que esperaba"
                control={<Radio color="primary" />}
                label="La aplicación no cumple mis requerimientos"
              />
              <FormControlLabel
                value="Otro"
                control={<Radio color="primary" />}
                label="Otro motivo"
              />
            </RadioGroup>

            <Field
              name="descripcion"
              label="Detalle o descripción adicional"
              fullWidth
              multiline
              rows={3}
              size="small"
              as={TextField}
              sx={{ mb: 3 }}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
              <Button variant="outlined" color="secondary" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button color="error" variant="contained" type="submit">
                Confirmar Solicitud
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default DeleteComplejoModal;
