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
  image?: string;
}

export const newsItems: NewsItem[] = [
  {
    slug: 'plan-logistica-colaborativa-2026-2027',
    title: 'CLPC presentó su planificación en primera sesión del Plan Logística Colaborativa 2026-2027 (Macrozona Centro)',
    date: '2026-11-30',
    category: 'Operaciones',
    featured: true,
    excerpt:
      'En la instancia impulsada por MTT, Ministerio de Economía y SUBREI, la CLPC expuso cuatro iniciativas clave para la eficiencia, trazabilidad y fluidez operacional del puerto.',
    content: [
      'En la Comunidad Logística Portuaria Coquimbo (CLPC) seguimos impulsando acciones concretas para optimizar nuestra cadena logística y potenciar el comercio exterior de la región. En el marco de la primera sesión, correspondiente a la macrozona centro, del Plan de Logística Colaborativa 2026-2027 —impulsado por el Ministerio de Transportes y Telecomunicaciones (MTT) y el Ministerio de Economía, Fomento y Turismo de Chile, en coordinación con el Programa de Desarrollo Logístico y la Subsecretaría de Relaciones Económicas Internacionales (SUBREI)—, expusimos nuestros objetivos e iniciativas clave para este período.',
      'Como parte de nuestra estrategia operativa, estamos impulsando cuatro iniciativas clave enfocadas en la eficiencia y fluidez del puerto. En el marco del Plan Verano 2026-2027, trabajamos colaborativamente con la cadena logística mediante planificación semanal para agilizar los accesos y reducir errores documentales, complementado con la integración tecnológica de SITCOMEX y el seguimiento vía Gate Manager para asegurar procesos digitales eficientes, trazabilidad de la carga y optimizar la llegada de camiones desde las plantas frigoríficas a la zona de regulación de frecuencia.',
      'Asimismo, estamos coordinando anticipadamente los volúmenes de carga y la capacidad de transferencia junto a los actores productivos del hinterland, mientras reforzamos la gestión vial con jornadas de fiscalización en puntos críticos como la Ruta 44 para prevenir la congestión y mantener despejadas las vías de acceso.',
      'En una segunda sesión ampliada del Plan de Logística Colaborativa 2026–2027, la CLPC presentó nuevos avances de estas iniciativas. Durante el Plan Verano se realizaron sesiones de coordinación sobre protocolos de emergencias sanitarias y procesos de exportación y control de acceso con SAG y Aduanas. EPCO lidera reuniones semanales de planificación logística y se trabaja en coordinación vial y alternativas de acceso al terminal.',
      'En materia de digitalización, Gate Manager completó dentro del plazo los desarrollos asociados al cumplimiento de la Ley 21.719 y realizó sus primeras consultas exitosas a SITCOMEX. La siguiente etapa considera medir las validaciones y desarrollar una capa de integración para los integrantes de la CLPC, con un hito previsto para marzo de 2027. Paralelamente, avanza un módulo de trazabilidad agroexportadora, con pruebas en tiempo real junto a una planta exportadora y la zona de regulación de frecuencia.',
      'Para la Ruta 44 se contempla coordinar al menos dos jornadas de fiscalización con las autoridades durante la temporada estival. Se trata de acciones planificadas, no de fiscalizaciones que ya se hayan realizado.',
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026 y LinkedIn oficial de CLPC · Avances de la Sesión Ampliada N.º 2',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_clpc-present%C3%B3-sus-avances-en-el-plan-de-activity-7538206418047250432-aJ7S',
    image: '/images/noticias/plan-logistica-colaborativa-2026.jpg',
  },
  {
    slug: 'tercer-encuentro-nacional-comunidades-logisticas',
    title: 'Puerto Coquimbo reunió a las comunidades logísticas portuarias del país',
    date: '2026-11-15',
    category: 'Encuentros',
    featured: true,
    excerpt:
      'Coquimbo fue sede del 3° Encuentro de Comunidades Logísticas Portuarias, organizado por la Comisión Nacional, CLPC y EPCO con la colaboración de Conecta Logística.',
    content: [
      'Coquimbo fue sede del 3° Encuentro de Comunidades Logísticas Portuarias, realizado en el Terminal de Pasajeros del Puerto de Coquimbo y organizado por la Comisión Nacional de Comunidades Logísticas Portuarias, la Comunidad Logística Portuaria de Coquimbo (CLPC) y la Empresa Portuaria Coquimbo, con la colaboración de Conecta Logística.',
      'Por tercer año consecutivo, la instancia reunió a representantes de comunidades de distintas zonas del país, autoridades, empresas y la academia, y buscó poner en valor el rol de estas comunidades como articuladoras de confianza, competitividad y desarrollo del sistema portuario chileno.',
      'En ese marco, la presentación de la Comisión Nacional dio inicio al encuentro, exponiendo las razones por las que se conformó la instancia y el proceso desarrollado desde San Antonio y Valparaíso hasta Coquimbo, además de desafíos comunes como financiamiento, postulación a proyectos y gobernanza.',
      'Por su parte, Ultraport y Terminal Puerto Coquimbo (TPC) dieron a conocer las acciones que desarrollan junto a la comunidad portuaria para impulsar exportaciones e importaciones. Desde la academia se abordó el rol de las comunidades logísticas, mientras que FY Group presentó su labor regional y Aduana Coquimbo compartió su experiencia de colaboración intersectorial.',
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026',
    image: '/images/noticias/tercer-encuentro-cnclp.jpg',
  },
  {
    slug: 'clpc-panel-siop-2026-gobernanza-integracion',
    title: 'La CLPC participó en panel del SIOP 2026 sobre gobernanza e integración logística',
    date: '2026-11-13',
    category: 'Encuentros',
    featured: true,
    excerpt:
      'En el XI Seminario Internacional de Ingeniería y Operación Portuaria, la CLPC abordó la coordinación entre actores, integración y planificación de largo plazo.',
    content: [
      'Entre el 11 y el 13 de noviembre se realizó en Coquimbo el XI Seminario Internacional de Ingeniería y Operación Portuaria (SIOP), instancia que reunió a representantes de la industria, la academia y el sector público. En ese marco, la Comunidad Logística Portuaria Coquimbo (CLPC) participó con el panel “Gobernanza e Integración Logística: La Clave para la Resiliencia y Sostenibilidad Portuaria”.',
      'El espacio de conversación contó con la introducción de Pilar Larraín, gerente general de Colsa, y la participación de Felipe Candia (CLP Chacabuco y gerente general de Emporcha), Braulio Cubillos (FOLOVAP y director regional de Aduana Valparaíso) y Javier Rivera (CLP Arica y gerente de Concesiones y Logística de EPA).',
      '“Es relevante que un seminario de ingeniería y operación portuaria como el SIOP haya abierto un espacio para las comunidades logísticas. Este panel nos permitió compartir la experiencia de distintos puertos y actores de la cadena, y reforzar que la gobernanza y la integración logística son parte central de la resiliencia y sostenibilidad portuaria”, señaló Benita Monárdez, gerente de la CLPC, quien además moderó el primer bloque del evento junto a Alberto Undurraga y Ernesto Piwonka.',
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026',
    image: '/images/noticias/siop-2026-panel.jpg',
  },
  {
    slug: 'lanzamiento-temporada-cruceros-2026-2027',
    title: 'Coquimbo se prepara para la nueva temporada de cruceros 2026-2027',
    date: '2026-11-24',
    category: 'Operaciones',
    excerpt:
      'La temporada se inició el 3 de diciembre con la recalada del Oosterdam y marcará un hito histórico el 18 de enero con la primera recalada doble de cruceros.',
    content: [
      'Con una reunión de coordinación en formato híbrido, organizada por Empresa Portuaria Coquimbo, se inició la planificación operativa de la temporada de cruceros 2026-2027.',
      'La instancia reunió a los actores clave de la cadena logística en atención a cruceros: empresa portuaria, terminal, agencias de naves, comunidad logística, servicios públicos y agencias encargadas de la coordinación de las recaladas, con el objetivo de compartir información actualizada y alinear criterios para una temporada segura y sin inconvenientes.',
      'La temporada se inició el 3 de diciembre con la recalada del Oosterdam, y contará con un hito histórico: el 18 de enero Coquimbo recibirá, por primera vez, una recalada doble de cruceros.',
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026',
    image: '/images/noticias/cruceros-2026-2027.jpg',
  },
  {
    slug: 'preparacion-temporada-exportacion-fruta-verano',
    title: 'Puerto de Coquimbo y CLPC coordinan preparación para la temporada de exportación frutícola',
    date: '2026-11-27',
    category: 'Operaciones',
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
    title: 'Estudiantes y académicos de Tucumán visitaron Puerto Coquimbo',
    date: '2026-11-20',
    category: 'Comunidad',
    excerpt:
      'Una delegación de aproximadamente 25 personas de UNSTA (Tucumán) y Universidad Santo Tomás realizó una visita técnica a Terminal Puerto Coquimbo.',
    content: [
      'Una delegación de aproximadamente 25 personas, integrada por representantes de la Facultad de Ingeniería de la Universidad del Norte Santo Tomás de Aquino de Tucumán (Argentina) y de la Facultad de Ingeniería de la Universidad Santo Tomás (CL) de la región, realizó una visita técnica a las instalaciones de Terminal Puerto Coquimbo.',
      'La actividad fue organizada por el Gobierno Regional de Coquimbo, en el marco del trabajo de vinculación y cooperación binacional que se ha impulsado a partir de la visita de la delegación regional a Tucumán. Su objetivo fue que ambas delegaciones conocieran en terreno la infraestructura, la operación y las proyecciones del terminal, así como su rol estratégico en el desarrollo logístico y portuario, como también en la integración entre Chile y Argentina.',
      'Desde la Comunidad Logística Portuaria Coquimbo (CLPC), Benita Monárdez, gerente de la comunidad, recibió al grupo y compartió información sobre el funcionamiento del puerto de Coquimbo, la comunidad logística portuaria y sus desafíos. “Para la CLPC fue una grata experiencia poder aportar a la formación de futuros profesionales y fortalecer los lazos de cooperación entre instituciones académicas, actores portuarios y territorios de ambos países. Agradecemos las muestras de cariño y los reconocimientos de los profesores y estudiantes de la delegación”, indicó.',
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026',
    image: '/images/noticias/visita-tucuman.jpg',
  },
  {
    slug: 'cuarta-sesion-consejo-coordinacion-ciudad-puerto-2026',
    title: 'CLPC participó en la cuarta sesión anual del Consejo de Coordinación Ciudad Puerto',
    date: '2026-12-09',
    category: 'Encuentros',
    excerpt:
      'La sesión abordó proyectos de accesibilidad y gestión vehicular, además de iniciativas para el borde costero, el Mercado del Mar y el Sitio de Inspección USDA.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo (CLPC) participó en la cuarta sesión anual del Consejo de Coordinación Ciudad Puerto, realizada el 9 de diciembre y presidida por el gobernador regional de Coquimbo, Cristóbal Juliá, con la secretaría ejecutiva de la Empresa Portuaria Coquimbo.',
      'Durante la jornada se revisó el trabajo de las subcomisiones de Accesibilidad Regional, con una mirada de mediano y largo plazo, y de Gestión Vehicular, enfocada en acciones de corto plazo. También se compartieron actualizaciones sobre el Mejoramiento del Borde Costero, el Mercado del Mar y el Sitio de Inspección USDA.',
      'La agenda incluyó además balances del Seminario Internacional de Ingeniería y Operación Portuaria 2026, el inicio de la temporada de cruceros 2026–2027 y el XXIX Comité de Integración Agua Negra. La instancia permitió dar continuidad a la coordinación público-privada y ciudadana en torno a los desafíos del puerto y su relación con Coquimbo.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Consejo de Coordinación Ciudad Puerto',
    sourceUrl: 'https://cl.linkedin.com/company/comunidad-log%C3%ADstica-puerto-coquimbo',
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
