export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  category: 'Operaciones' | 'Encuentros' | 'Comunidad' | 'Internacional';
  excerpt: string;
  content: string[];
  featured?: boolean;
  sourceLabel?: string;
  sourceUrl?: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: 'preparacion-temporada-exportacion-fruta-verano',
    title: 'Puerto de Coquimbo y CLPC coordinan preparación para la temporada de exportación frutícola',
    date: '2026-11-27',
    category: 'Operaciones',
    featured: true,
    excerpt:
      'Con más de 72.000 toneladas de fruta de verano proyectadas —principalmente uva de mesa hacia Norteamérica—, la comunidad logística ajusta flujos y procesos previos a diciembre.',
    content: [
      'De cara al inicio de la temporada estival en diciembre, los distintos actores que integran la Comunidad Logística Portuaria de Coquimbo (CLPC) mantienen una coordinación anticipada para asegurar operaciones fluidas, seguras y competitivas.',
      'El Puerto de Coquimbo moviliza más de 72.000 toneladas de fruta de verano, destacando los envíos de uva de mesa provenientes de los valles de Elqui y Limarí con destino principal a Norteamérica.',
      'Este trabajo colaborativo permite sincronizar la llegada de transporte terrestre, inspecciones fitosanitarias y embarques junto a Terminal Puerto Coquimbo (TPC), servicios públicos y gremios exportadores.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC',
    sourceUrl: 'https://www.linkedin.com/company/comunidad-log%C3%ADstica-puerto-coquimbo/',
  },
  {
    slug: 'lanzamiento-temporada-cruceros-2026-2027',
    title: 'Mesa público-privada coordina inicio de la temporada de cruceros 2026–2027 en Coquimbo',
    date: '2026-11-24',
    category: 'Operaciones',
    featured: true,
    excerpt:
      'La temporada comienza el 3 de diciembre con la recalada del Oosterdam y marcará un hito histórico el 18 de enero con el primer recalado doble en el puerto.',
    content: [
      'En una jornada híbrida convocada por Empresa Portuaria Coquimbo (EPCO), representantes del terminal, líneas navieras, agencias, servicios públicos y la CLPC revisaron los protocolos operativos para la temporada de cruceros 2026–2027.',
      'El calendario inicia el 3 de diciembre con la recalada de la nave Oosterdam y contempla un hito histórico el próximo 18 de enero, fecha en la que Coquimbo recibirá por primera vez un recalado doble simultáneo de cruceros.',
      'La articulación temprana busca resguardar la seguridad portuaria, agilizar la atención de pasajeros y potenciar la integración entre el puerto y la ciudad.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC',
    sourceUrl: 'https://www.linkedin.com/company/comunidad-log%C3%ADstica-puerto-coquimbo/',
  },
  {
    slug: 'tercer-encuentro-nacional-comunidades-logisticas',
    title: 'Coquimbo reunió al 3º Encuentro Nacional de Comunidades Logísticas Portuarias y XI SIOP 2026',
    date: '2026-11-12',
    category: 'Encuentros',
    featured: true,
    excerpt:
      'Organizado junto a CNCLP, EPCO y Conecta Logística, el encuentro abordó gobernanza, resiliencia portuaria, seguridad y descentralización logística.',
    content: [
      'El Terminal de Pasajeros de Puerto Coquimbo fue sede del 3º Encuentro de Comunidades Logísticas Portuarias, instancia organizada por la Comisión Nacional de Comunidades Logísticas Portuarias (CNCLP), la CLPC y Empresa Portuaria Coquimbo con apoyo de Conecta Logística.',
      'La jornada incluyó exposiciones de Ultraport, Terminal Puerto Coquimbo (TPC), Universidad de Valparaíso, Aduana Coquimbo y FY Group, además de reflexiones sobre coordinación territorial y políticas públicas del Ministerio de Transportes y Telecomunicaciones.',
      'En paralelo, la CLPC participó en el XI Seminario Internacional de Ingeniería y Operación Portuaria (XI SIOP 2026), moderando el panel sobre gobernanza e integración logística junto a líderes de COLSA, FOLOVAP, CLP Arica y CLP Chacabuco.',
    ],
    sourceLabel: 'Referencia COLSA / CNCLP',
    sourceUrl:
      'https://www.colsa.cl/coquimbo-reunio-a-las-comunidades-logisticas-portuarias-del-pais-para-fortalecer-el-trabajo-colaborativo/',
  },
  {
    slug: 'integracion-binacional-san-juan-paso-agua-negra',
    title: 'Misión regional en San Juan impulsa conectividad logística por el Paso de Agua Negra',
    date: '2026-11-23',
    category: 'Internacional',
    excerpt:
      'La Región de Coquimbo y TPC reforzaron la agenda de integración binacional y desarrollo minero hacia los mercados del Pacífico durante el FNS Forum 2026.',
    content: [
      'En el marco de la Fiesta Nacional del Sol y el FNS Forum 2026 en San Juan, Argentina, la delegación encabezada por el Gobierno Regional de Coquimbo y Terminal Puerto Coquimbo (TPC) abordó oportunidades de inversión, minería y logística transcordillerana.',
      'El trabajo da continuidad a la agenda sostenida con San Juan y Tucumán para posicionar al Puerto de Coquimbo como puerta de salida natural hacia el Pacífico a través del Paso de Agua Negra.',
    ],
  },
  {
    slug: 'visita-tecnica-estudiantes-ingenieria-tucuman-chile',
    title: 'Delegación académica de Argentina y Chile realiza visita técnica al Puerto de Coquimbo',
    date: '2026-11-20',
    category: 'Comunidad',
    excerpt:
      'Cerca de 25 estudiantes y docentes de UNSTA (Tucumán) y Universidad Santo Tomás conocieron la operación portuaria y el rol articulador de la CLPC.',
    content: [
      'Una delegación de aproximadamente 25 estudiantes y académicos de ingeniería de la Universidad del Norte Santo Tomás de Aquino (Tucumán, Argentina) y la Universidad Santo Tomás (Chile) visitó las instalaciones de Terminal Puerto Coquimbo.',
      'La actividad, coordinada por el Gobierno Regional de Coquimbo, contó con la bienvenida de la gerente de CLPC, Benita Monárdez, quien expuso sobre la operación portuaria y los desafíos de integración logística regional.',
    ],
  },
  {
    slug: 'aniversario-119-sociedad-agricola-del-norte',
    title: 'CLPC saluda a Sociedad Agrícola del Norte (SAN) en su 119° aniversario',
    date: '2026-11-19',
    category: 'Comunidad',
    excerpt:
      'El gremio agrícola regional es socio fundador de la comunidad logística y pieza clave en la conexión entre el mundo rural y el puerto.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo felicitó a la Sociedad Agrícola del Norte A.G. (SAN) y a su presidenta María Inés Figari —integrante del directorio de CLPC— por sus 119 años de trayectoria apoyando a productores y exportadores de la región.',
    ],
  },
];
