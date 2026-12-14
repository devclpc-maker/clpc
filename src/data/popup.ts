/**
 * CONFIGURACIÓN DE POP-UP (VENTANA EMERGENTE)
 * ------------------------------------------
 * Para activar un pop-up en el sitio:
 * 1. Cambia `active` a `true` (o `false` para desactivarlo).
 * 2. Cambia `id` cuando quieras que usuarios que ya lo cerraron vuelvan a verlo.
 * 3. Opcional: define `expiresAt` ("YYYY-MM-DD").
 */
export interface PopupConfig {
  id: string;
  active: boolean;
  eyebrow?: string;
  title: string;
  body: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryText?: string;
  expiresAt?: string;
}

export const popupConfig: PopupConfig = {
  id: 'saludo-navidad-2026',
  active: true,
  eyebrow: '🎄 Felices Fiestas · CLPC',
  title: '¡Feliz Navidad y Próspero Año Nuevo!',
  body: 'La Comunidad Logística Portuaria de Coquimbo (CLPC) desea a todos sus socios, colaboradores y familias unas felices fiestas y un 2027 lleno de trabajo colaborativo y desarrollo sustentable para nuestro puerto.',
  ctaText: 'Contáctanos',
  ctaHref: '/contacto',
  secondaryText: 'Cerrar',
  expiresAt: '2026-12-31',
};
