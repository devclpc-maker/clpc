export interface WorkingGroup {
  id: string;
  title: string;
  axis: string;
  summary: string;
  initiatives: string[];
}

export const workingGroups: WorkingGroup[] = [
  {
    id: 'ultima-milla',
    title: 'Última Milla y Gestión Vehicular',
    axis: 'Congestión y Seguridad Vial',
    summary:
      'Coordinación junto al Consejo de Coordinación Ciudad Puerto (CCCP) para ordenar los accesos viales y optimizar el flujo de camiones en temporadas peak.',
    initiatives: [
      'Planificación de ventanas y accesos durante exportación frutícola',
      'Seguridad vial y convivencia urbana en el entorno portuario',
      'Seguimiento de tiempos de atención en antepuerto y terminal',
    ],
  },
  {
    id: 'procesos-pcs',
    title: 'Eficiencia Operativa y Digitalización',
    axis: 'Herramientas de Soporte',
    summary:
      'Estandarización de flujos documentales y físicos entre operadores, servicios fiscalizadores y el sistema portuario.',
    initiatives: [
      'Alineamiento con ventanillas únicas (SICEX / VUMAR) y estándares PCS',
      'Trazabilidad documental y reducción de brechas operativas',
      'Mesas de preparación anticipada (fruta y cruceros)',
    ],
  },
  {
    id: 'sostenibilidad-ciudad',
    title: 'Sostenibilidad y Relación Ciudad-Puerto',
    axis: 'Desarrollo Sustentable',
    summary:
      'Iniciativas orientadas a reducir impactos ambientales, fortalecer el sentido de pertenencia y vincular el puerto con la comunidad y la academia.',
    initiatives: [
      'Visitas técnicas académicas y formación de capital humano',
      'Coordinación de temporada de cruceros y turismo regional',
      'Integración binacional (Paso de Agua Negra) y desarrollo regional',
    ],
  },
];
