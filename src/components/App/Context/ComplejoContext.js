import React, { useEffect, useState } from "react";
import { useLocation, useParams, useMatch } from "react-router-dom";
import { getComplejosById } from "api/complejos";

export const ComplejoContext = React.createContext(null);

const CurrentComplejo = ({ children }) => {
  const [currentComplejo, setCurrentComplejo] = useState(null);
  const location = useLocation();

  // Match /app/complejos/:idComplejo or any nested path
  const match = useMatch("/app/complejos/:idComplejo/*");
  const idComplejo = match?.params?.idComplejo || null;

  useEffect(() => {
    if (idComplejo) {
      if (!currentComplejo || currentComplejo.id !== idComplejo) {
        getComplejosById(idComplejo).then((response) => {
          if (response.status === "OK") {
            setCurrentComplejo({ ...response.data, id: idComplejo });
          }
        });
      }
    } else {
      // Check if location has /app/complejos/:id
      const parts = location.pathname.split("/");
      const compIdx = parts.indexOf("complejos");
      if (compIdx !== -1 && parts[compIdx + 1] && parts[compIdx + 1] !== "registrar") {
        const id = parts[compIdx + 1];
        if (!currentComplejo || currentComplejo.id !== id) {
          getComplejosById(id).then((response) => {
            if (response.status === "OK") {
              setCurrentComplejo({ ...response.data, id });
            }
          });
        }
      } else {
        setCurrentComplejo(null);
      }
    }
  }, [idComplejo, location.pathname]);

  return (
    <ComplejoContext.Provider value={currentComplejo}>
      {children}
    </ComplejoContext.Provider>
  );
};

export default CurrentComplejo;