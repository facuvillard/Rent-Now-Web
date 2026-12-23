import { createContext, useEffect, useState, type ReactNode } from 'react';
import { useMatch } from 'react-router-dom';
import { getComplex, type Complex } from 'api';

export const ComplejoContext = createContext<Complex | null>(null);

/** Complejo de la URL, para mostrar su nombre en la barra. */
export default function CurrentComplejo({ children }: { children: ReactNode }) {
  const [complex, setComplex] = useState<Complex | null>(null);
  const id = useMatch('/app/complejos/:idComplejo/*')?.params.idComplejo;

  useEffect(() => {
    let current = true;
    setComplex(null);
    if (id && id !== 'registrar') getComplex(id).then((c) => current && setComplex(c), () => {});
    return () => {
      current = false;
    };
  }, [id]);

  return <ComplejoContext.Provider value={complex}>{children}</ComplejoContext.Provider>;
}
