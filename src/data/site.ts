export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  foundedDate: string;
  address: string;
  city: string;
  email: string;
  linkedinUrl: string;
}

export const siteConfig: SiteConfig = {
  name: 'Comunidad Logística Portuaria Coquimbo',
  shortName: 'CLPC',
  tagline:
    'Velamos por el desarrollo sustentable del sistema portuario, la eficiencia logística y la integración ciudad-puerto.',
  description:
    'Instancia de articulación público-privada constituida en 2017 para potenciar la competitividad, eficiencia y sostenibilidad de la cadena logística del Puerto de Coquimbo.',
  foundedDate: '26 de septiembre de 2017',
  address: 'Juan Melgarejo 678',
  city: 'Coquimbo, Región de Coquimbo, Chile',
  email: 'contacto@clpc.cl',
  linkedinUrl:
    'https://www.linkedin.com/company/comunidad-log%C3%ADstica-puerto-coquimbo/',
};

export interface KeyMetric {
  value: string;
  label: string;
  detail: string;
}

export const keyMetrics: KeyMetric[] = [
  {
    value: '2017',
    label: 'Año de constitución',
    detail: 'Alianza público-privada articulada desde el 26 de septiembre de 2017.',
  },
  {
    value: '+72.000 t',
    label: 'Fruta de exportación',
    detail: 'Carga estacional coordinada (uva de mesa y producción de Elqui y Limarí).',
  },
  {
    value: '2026–2027',
    label: 'Temporada de cruceros',
    detail: 'Coordinación integral con hito de primer recalado doble en enero.',
  },
  {
    value: 'CNCLP',
    label: 'Red nacional portuaria',
    detail: 'Integración activa junto a comunidades logísticas de todo Chile y MTT.',
  },
];
