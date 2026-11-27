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
  id: 'encuentro-cnclp-2026',
  active: false,
  eyebrow: 'Aviso Institucional CLPC',
  title: '3º Encuentro Nacional de Comunidades Logísticas Portuarias',
  body: 'Coquimbo reunió a las comunidades logísticas portuarias del país junto a CNCLP, Empresa Portuaria Coquimbo y Conecta Logística para fortalecer el trabajo colaborativo.',
  ctaText: 'Leer resumen',
  ctaHref: '/noticias/tercer-encuentro-nacional-comunidades-logisticas',
  secondaryText: 'Cerrar',
  expiresAt: '2026-12-31',
};
