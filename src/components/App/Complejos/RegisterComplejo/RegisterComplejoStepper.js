import React, { useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Box,
  Paper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Formik, Form } from "formik";

const RegisterComplejoStepper = ({ children, onSubmit, ...props }) => {
  const childrenArray = React.Children.toArray(children);
  const [activeStep, setActiveStep] = useState(0);
  const currentChild = childrenArray[activeStep];

  const isLastStep = () => activeStep === childrenArray.length - 1;
  const isFotosStep = () => activeStep === 1;

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleFormSubmit = async (values, bag) => {
    if (isLastStep()) {
      await onSubmit(values, bag);
      return;
    }
    setActiveStep((step) => step + 1);
  };

  return (
    <Box sx={{ width: "100%", minHeight: "650px", display: "flex", flexDirection: "column" }}>
      {/* Stepper Header */}
      <Box sx={{ p: { xs: 2, sm: 3 }, borderBottom: "1px solid #E2E8F0", backgroundColor: "#F8FAFC" }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {childrenArray.map((step, idx) => (
            <Step key={step.props.label || idx}>
              <StepLabel sx={{ '& .MuiStepLabel-label': { fontWeight: 600 } }}>
                {step.props.label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Form Content */}
      <Formik
        {...props}
        onSubmit={handleFormSubmit}
        validationSchema={currentChild.props.validationSchema}
      >
        {({ errors, values, touched, isSubmitting }) => (
          <Form style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "24px" }}>
            <Box sx={{ flexGrow: 1, mb: 4 }}>
              {React.cloneElement(currentChild, {
                errors,
                touched,
                values,
              })}
            </Box>

            {/* Stepper Navigation Buttons */}
            <Box
              sx={{
                pt: 2,
                borderTop: "1px solid #E2E8F0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Button
                disabled={activeStep === 0}
                variant="outlined"
                color="secondary"
                onClick={handleBack}
                startIcon={<ArrowBackIcon />}
              >
                Volver
              </Button>

              <Button
                variant="contained"
                color="primary"
                type="submit"
                disabled={isSubmitting}
                endIcon={isLastStep() ? <CheckCircleIcon /> : <ArrowForwardIcon />}
                sx={{ px: 4, py: 1, fontWeight: 700 }}
              >
                {isLastStep() ? "Finalizar Registro" : "Siguiente"}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default RegisterComplejoStepper;
