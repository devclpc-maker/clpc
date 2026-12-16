export interface DocumentItem {
  title: string;
  author: string;
  year: string;
  description: string;
  category: string;
  fileUrl?: string;
}

export const documentItems: DocumentItem[] = [
  {
    title: 'Política Nacional Logística Portuaria: Consolidado de diagnósticos y propuestas',
    author: 'Subsecretaría de Transportes / MTT / MINECON',
    year: '2023',
    category: 'Política Pública',
    description:
      'Consolidado de diagnósticos, brechas y propuestas base para el desarrollo sostenible, competitivo y coordinado del sistema logístico-portuario nacional.',
    fileUrl: '/docs/politica-nacional-logistica-portuaria-2023.pdf',
  },
  {
    title: 'Recomendaciones de Logística Urbana para Municipios',
    author: 'MTT / Conecta Logística / CORFO',
    year: '2023',
    category: 'Logística Urbana',
    description:
      'Iniciativas municipales sobre zonas de baja emisión, infraestructura compartida, ventanas horarias de carga/descarga y datos de transporte urbano.',
    fileUrl: '/docs/recomendaciones-logistica-urbana-municipios-2023.pdf',
  },
  {
    title: 'Guía de Buenas Prácticas: Comunidades Logísticas Portuarias',
    author: 'Ministerio de Transportes y Telecomunicaciones / CORFO',
    year: '2018',
    category: 'Gobernanza CLP',
    description:
      'Lineamientos metodológicos para la conformación, gobernanza, planificación estratégica, grupos de trabajo y sostenibilidad de Comunidades Logísticas Portuarias en Chile.',
    fileUrl: '/docs/guia-buenas-practicas-clp-2018.pdf',
  },
  {
    title: 'Plan de Logística Colaborativa y Red CNCLP',
    author: 'Comisión Nacional de Comunidades Logísticas Portuarias',
    year: '2026',
    category: 'Articulación Nacional',
    description:
      'Marco de colaboración entre las comunidades logísticas portuarias del país para estandarizar indicadores, seguridad y competitividad.',
  },
];
