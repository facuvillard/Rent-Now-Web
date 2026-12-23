const phone = String(import.meta.env.VITE_SUPPORT_WHATSAPP ?? '').replace(/\D/g, '');

/** Vacío si no se configuró el número: en ese caso no se muestra el link. */
export const WHATSAPP_URL = phone && `https://wa.me/${phone}`;
