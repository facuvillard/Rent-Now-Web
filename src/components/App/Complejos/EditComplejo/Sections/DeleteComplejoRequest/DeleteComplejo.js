import React, { useState, useContext } from "react";
import { Typography, Button, CircularProgress, Box, Alert, AlertTitle } from "@mui/material";
import * as Routes from "constants/routes";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import Dialog from "components/utils/Dialog/Dialog";
import DeleteComplejoModal from "./DeleteComplejoModal";
import { useParams, Link } from "react-router-dom";
import { sendEmailApi } from "api/misc";
import { AuthContext } from "Auth/Auth";

const DeleteComplejo = ({ complejo = {} }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { idComplejo } = useParams();
  const { currentUser } = useContext(AuthContext);

  const [alert, setAlert] = useState({
    open: false,
    text: "",
    type: "info",
  });

  const deleteHandler = async (data) => {
    setIsLoading(true);
    const mensaje = {
      idComplejo,
      nombreComplejo: complejo.nombre,
      telefonoComplejo: complejo.telefono,
      emailComplejo: complejo.email,
      data,
      emailUser: currentUser?.email,
    };
    const formatedData = {
      destinatario: "contacto.rentnow@gmail.com",
      asunto: `Solicitud de Baja de Complejo - ${complejo.nombre}`,
      contenido: JSON.stringify(mensaje, null, 2),
      adjuntos: null,
    };

    try {
      const result = await sendEmailApi(formatedData);
      if (result.status === "OK") {
        setAlert({
          open: true,
          text: "Solicitud de baja enviada con éxito. Será procesada a la brevedad.",
          type: "success",
        });
        setSent(true);
      } else {
        setAlert({
          open: true,
          text: result.message || "Error al enviar la solicitud",
          type: "error",
        });
      }
    } catch {
      setAlert({
        open: true,
        text: "Error de comunicación al solicitar la baja",
        type: "error",
      });
    }
    setIsLoading(false);
  };

  if (sent) {
    return (
      <Box sx={{ my: 2 }}>
        <Alert severity="success">
          <AlertTitle>¡Solicitud de baja recibida!</AlertTitle>
          Tu solicitud está siendo evaluada por el equipo de administración de Rent Now. Recibirás una notificación por email cuando se haga efectiva.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", py: 1 }}>
      <Typography variant="body1" sx={{ color: "#334155", mb: 2 }}>
        Desde aquí puedes iniciar el proceso de baja del complejo. Al darse de baja, el establecimiento pasará a estado <strong>Deshabilitado</strong> y no podrá recibir nuevas reservas ni aparecerá en la búsqueda pública de usuarios.
      </Typography>

      <Typography variant="body2" sx={{ color: "#64748B", mb: 3 }}>
        Cualquier reserva futura pendiente deberá ser cancelada o gestionada con los clientes. Si en el futuro deseas reactivarlo, podrás solicitarlo en la sección de Contacto.
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        <Button
          variant="contained"
          color="error"
          disabled={isLoading}
          onClick={() => setOpen(true)}
          sx={{ px: 4, py: 1.2, fontWeight: 700 }}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : "Solicitar Baja del Complejo"}
        </Button>
      </Box>

      <Dialog
        title="¿Confirmas la solicitud de baja?"
        open={open}
        setOpen={setOpen}
        size="sm"
      >
        <DeleteComplejoModal
          text="Por favor indicanos el motivo por el cual deseas dar de baja este complejo:"
          setOpen={setOpen}
          deleteHandler={deleteHandler}
        />
      </Dialog>

      <AlertCustom
        type={alert.type}
        text={alert.text}
        open={alert.open}
        setOpen={(open) => setAlert((prev) => ({ ...prev, open }))}
      />
    </Box>
  );
};

export default DeleteComplejo;
