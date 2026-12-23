export const HOME = '/';
export const LOGIN = '/login';
export const RESET_PASSWORD = '/reset-password';

export const COMPLEJOS = '/app/complejos';
export const REGISTRAR_COMPLEJO = `${COMPLEJOS}/registrar`;
export const COMPLEJO = `${COMPLEJOS}/:idComplejo`;
export const AGENDA = `${COMPLEJO}/agenda`;
export const MODIFICAR_COMPLEJO = `${COMPLEJO}/modificar`;
export const ESPACIOS = `${COMPLEJO}/espacios`;
export const REGISTRAR_ESPACIO = `${ESPACIOS}/registrar`;
export const MODIFICAR_ESPACIO = `${ESPACIOS}/:idEspacio/modificar`;

export const USUARIOS = '/admin/usuarios';
export const ADMIN_COMPLEJOS = '/admin/complejos';
