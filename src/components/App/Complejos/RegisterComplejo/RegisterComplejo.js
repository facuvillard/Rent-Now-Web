import React, { useState, useContext, useEffect } from "react";
import { Paper, Box } from "@mui/material";
import RegisterComplejoStepper from "./RegisterComplejoStepper";
import BasicData from "./Steps/BasicData/BasicData";
import Fotos from "./Steps/Fotos/Fotos";
import * as yup from "yup";
import { AuthContext } from "Auth/Auth";
import { createComplejoApi } from "api/complejos";
import RegisterSuccessComplejo from "./RegisterSuccessComplejo";
import AlertCustom from "components/utils/AlertCustom/AlertCustom";
import firebase from "firebase";
import Ubicacion from "./Steps/Ubicacion/Ubicacion";
import Horarios from "./Steps/Horarios/Horarios";

const RegistrarComplejo = () => {
  const { currentUser } = useContext(AuthContext);
  const [created, setCreated] = useState(false);
  const [complejo, setComplejo] = useState({});
  const [docRef, setDocRef] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertProps, setAlertProps] = useState({});

  useEffect(() => {
    setDocRef(firebase.firestore().collection("/complejos").doc());
  }, []);

  const registerComplejo = async (values) => {
    const userObj = {
      id: currentUser ? currentUser.uid : "anon",
      nombre: currentUser ? currentUser.displayName || currentUser.email : "Admin",
    };

    const complejoToSave = {
      ...values,
      usuarios: [userObj],
    };

    const response = await createComplejoApi(docRef, complejoToSave);

    if (response.status === "OK") {
      setCreated(true);
      setComplejo(complejoToSave);
      setAlertProps({
        type: "success",
        text: response.message,
      });
      setShowAlert(true);
    } else {
      setAlertProps({
        type: "error",
        text: response.message || "Error al registrar el complejo",
      });
      setShowAlert(true);
    }
  };

  const BasicDataValidationSchema = yup.object({
    nombre: yup
      .string()
      .required("Por favor completa el nombre del complejo")
      .min(3, "Mínimo 3 caracteres")
      .max(50, "Máximo 50 caracteres"),
    telefono: yup
      .string()
      .required("Por favor ingresa un teléfono de contacto")
      .min(6, "Teléfono demasiado corto"),
    email: yup
      .string()
      .email("Ingresa un correo electrónico válido")
      .required("Por favor ingresa un correo electrónico"),
  });

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", my: 2 }}>
      {!created ? (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
          }}
        >
          <RegisterComplejoStepper
            initialValues={{
              nombre: "",
              email: "",
              telefono: "",
              redes: {
                instagram: "",
                facebook: "",
                twitter: "",
              },
              fotos: [],
              ubicacion: {
                calle: "",
                numero: "",
                barrio: "",
                provincia: "",
                ciudad: "",
                latlng: null,
                geohash: "",
              },
              horarios: {},
            }}
            onSubmit={registerComplejo}
          >
            <ComplejoStep
              label="Datos básicos"
              validationSchema={BasicDataValidationSchema}
            >
              <BasicData />
            </ComplejoStep>
            <ComplejoStep label="Fotos">
              <Fotos docRef={docRef} />
            </ComplejoStep>
            <ComplejoStep label="Ubicación">
              <Ubicacion />
            </ComplejoStep>
            <ComplejoStep label="Horarios">
              <Horarios />
            </ComplejoStep>
          </RegisterComplejoStepper>
        </Paper>
      ) : (
        <RegisterSuccessComplejo complejo={complejo} />
      )}

      <AlertCustom
        type={alertProps.type}
        text={alertProps.text}
        open={showAlert}
        setOpen={setShowAlert}
      />
    </Box>
  );
};

const ComplejoStep = ({ children, errors, touched, values }) => {
  return <>{React.cloneElement(children, { errors, touched, values })}</>;
};

export default RegistrarComplejo;
