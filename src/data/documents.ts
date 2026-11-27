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
    title: 'Guía de Buenas Prácticas: Comunidades Logísticas Portuarias',
    author: 'Ministerio de Transportes y Telecomunicaciones / CORFO',
    year: '2018',
    category: 'Gobernanza CLP',
    description:
      'Lineamientos metodológicos para la conformación, gobernanza, planificación estratégica, grupos de trabajo y sostenibilidad de Comunidades Logísticas Portuarias en Chile.',
  },
  {
    title: 'Recomendaciones de Logística Urbana para Municipios',
    author: 'MTT / Conecta Logística / CORFO',
    year: '2023',
    category: 'Logística Urbana',
    description:
      'Iniciativas municipales sobre zonas de baja emisión, infraestructura compartida, ventanas horarias de carga/descarga y datos de transporte urbano.',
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
