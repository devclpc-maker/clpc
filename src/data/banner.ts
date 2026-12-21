/**
 * CONFIGURACIÓN DEL BANNER SUPERIOR DE AVISOS
 * ------------------------------------------
 * Para activar o cambiar el banner:
 * 1. Cambia `active` a `true` (o `false` para ocultarlo).
 * 2. Edita `badge`, `message`, `ctaText` y `ctaHref`.
 * 3. Opcional: define `expiresAt` en formato "YYYY-MM-DD" para que se oculte automáticamente después de esa fecha.
 */
export interface BannerConfig {
  id: string;
  active: boolean;
  variant: 'info' | 'highlight' | 'alert';
  badge?: string;
  message: string;
  ctaText?: string;
  ctaHref?: string;
  expiresAt?: string;
}

export const bannerConfig: BannerConfig = {
  id: 'temporada-fruta-cruceros-2026',
  active: false,
  variant: 'highlight',
  badge: 'Temporada 2026–2027',
  message:
    'Puerto de Coquimbo inicia coordinación integral para la temporada de exportación frutícola y cruceros 2026–2027.',
  ctaText: 'Ver noticias',
  ctaHref: '/noticias',
  expiresAt: '2027-03-31',
};
