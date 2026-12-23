import * as Routes from './routes';

export interface Breadcrumb {
  nombre: string;
  ruta: string;
}

export const APP_COMPLEJOS = [{ nombre: 'Complejos', ruta: Routes.COMPLEJOS }];
export const APP_AGENDA = [...APP_COMPLEJOS, { nombre: 'Agenda', ruta: Routes.AGENDA }];
export const APP_REGISTRAR_COMPLEJO = [...APP_COMPLEJOS, { nombre: 'Nuevo complejo', ruta: Routes.REGISTRAR_COMPLEJO }];
export const APP_MODIFICAR_COMPLEJO = [...APP_COMPLEJOS, { nombre: 'Mi complejo', ruta: Routes.MODIFICAR_COMPLEJO }];
export const APP_ESPACIOS = [...APP_COMPLEJOS, { nombre: 'Canchas', ruta: Routes.ESPACIOS }];
export const APP_REGISTRAR_ESPACIOS = [...APP_ESPACIOS, { nombre: 'Nueva cancha', ruta: Routes.REGISTRAR_ESPACIO }];
export const APP_MODIFICAR_ESPACIO = [...APP_ESPACIOS, { nombre: 'Editar cancha', ruta: Routes.MODIFICAR_ESPACIO }];
export const ADMIN_USUARIOS = [{ nombre: 'Usuarios', ruta: Routes.USUARIOS }];
export const ADMIN_COMPLEJOS = [{ nombre: 'Complejos', ruta: Routes.ADMIN_COMPLEJOS }];
