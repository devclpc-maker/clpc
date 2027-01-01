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
  images?: string[];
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
    images: ["https://media.licdn.com/dms/image/v2/D4D22AQHk2wNgF--iAA/feedshare-shrink_1280/B4DaJ0WyoFGcAI-/0/1797248461636?e=2147483647&v=beta&t=dZwMgTvsOpelGB20YsKklf_ROnbmTN4-Tg1BfXhEEfQ"],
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
    images: [
      "https://media.licdn.com/dms/image/v2/D4D22AQH6lBh5RRSUxQ/feedshare-shrink_800/B4DaJA87RgJEAk-/0/1796386043342?e=2147483647&v=beta&t=YLVakziQzfTljZyHgZ36PoKja7ffU5XCx6TDVdyjNGM",
      "https://media.licdn.com/dms/image/v2/D4D22AQGleW11uLh-7A/feedshare-shrink_800/B4DaJA87hlJkAg-/0/1796386044379?e=2147483647&v=beta&t=GYXyjxtd22jj0Cx3RFuxcH0w2DrVYW0V90KPD97pgg0",
      "https://media.licdn.com/dms/image/v2/D4D22AQFCJfPj4zON5A/feedshare-shrink_800/B4DaJA87M9JEAg-/0/1796386043022?e=2147483647&v=beta&t=klis8tEKVejTAy_YRAJS3K67fDdkXUPnTCVITK7IdsE",
      "https://media.licdn.com/dms/image/v2/D4D22AQFqCZPu3ODpDg/feedshare-shrink_800/B4DaJA87pRHYAg-/0/1796386044882?e=2147483647&v=beta&t=pM8Q3HeYrKpugk8JjRckwOzL0-LTqxzyBleMksPUJto"
    ],
    sourceLabel: 'Boletín Informativo CLPC · Noviembre 2026',
    image: '/images/noticias/cruceros-2026-2027.jpg',
  },
  {
    slug: 'preparacion-temporada-exportacion-fruta-verano',
    title: 'Puerto de Coquimbo inició la temporada frutícola 2026–2027 con embarques de uva de mesa y nectarines',
    date: '2026-12-30',
    category: 'Operaciones',
    featured: true,
    excerpt:
      'El primer embarque de la temporada salió con destino a Filadelfia, en una operación coordinada entre TPC, CLPC, exportadores y servicios públicos.',
    content: [
      'El Puerto de Coquimbo inició la temporada alta de exportación frutícola 2026–2027 con el primer embarque de uva de mesa y nectarines, operación que marca el comienzo del período de mayor actividad para la cadena agroexportadora regional.',
      'La operación se desarrolló en el marco de la recalada de la nave Polar Perú, atendida por Maersk. La carga considera productos de centros productivos de Copiapó, Huasco, Elqui y Limarí, con destino a Filadelfia y escalas en Callao y Panamá.',
      'La coordinación entre Terminal Puerto Coquimbo (TPC), la Comunidad Logística Portuaria de Coquimbo (CLPC), Empresa Portuaria Coquimbo (EPCO), exportadores y servicios públicos considera planificación logística semanal, gestión de flujos de camiones, trazabilidad y monitoreo de temperatura para resguardar la continuidad y calidad de la carga.',
      'Como antecedente, durante la temporada 2025–2026 TPC movilizó 69.400 toneladas de fruta en 32 recaladas. Para el nuevo período, el trabajo colaborativo busca fortalecer la eficiencia de los procesos y la competitividad de las exportaciones regionales.',
    ],
    images: ['https://image.agendalogistica.cl/2230204.jpg?imageId=2230204&x=0&y=0&cropw=100&croph=100&panox=0&panoy=0&panow=100&panoh=100&width=1200&height=683'],
    image: 'https://image.agendalogistica.cl/2230204.jpg?imageId=2230204&x=0&y=0&cropw=100&croph=100&panox=0&panoy=0&panow=100&panoh=100&width=1200&height=683',
    sourceLabel: 'Agenda Logística · 30 de diciembre de 2026',
    sourceUrl: 'https://www.agendalogistica.cl/exportaciones-maritimo-puertos/tpc-inicia-temporada-fruticola-con-embarque-de-uva-de-mesa-y-nectarines/2230191',
  },
  {
    slug: 'integracion-binacional-san-juan-paso-agua-negra',
    title: 'Misión regional en San Juan impulsa conectividad logística por el Paso de Agua Negra',
    date: '2026-11-23',
    category: 'Internacional',
    excerpt:
      'La Región de Coquimbo y TPC reforzaron la agenda de integración binacional y desarrollo minero hacia los mercados del Pacífico durante el FNS Forum 2026.',
    sourceLabel: 'LinkedIn de Terminal Puerto Coquimbo · Misión regional en San Juan',
    sourceUrl: 'https://es.linkedin.com/posts/terminal-puerto-coquimbo-s-a-_puertocoquimbo-integraci%C3%B3nbinacional-sanjuan-activity-7530611225542422528-VRvR',
    images: ["https://media.licdn.com/dms/image/v2/D4D22AQFRgA2NWSjL_g/feedshare-shrink_800/B4DaIIbAWPJYAg-/0/1795437627013?e=2147483647&v=beta&t=Lvbw_xkRHM5z7FDxxCx38-q3bfiCaAFell2zAddqlUs"],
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
    slug: 'clpc-acciones-accesibilidad-seguridad-vial-accesos-puerto',
    title: 'CLPC impulsa acciones para mejorar la accesibilidad y seguridad vial en los accesos al Puerto de Coquimbo',
    date: '2026-12-29',
    category: 'Operaciones',
    featured: true,
    excerpt:
      'La subcomisión de Accesibilidad revisó medidas para ordenar los flujos, reforzar la señalización y mejorar la coordinación del tránsito de carga hacia el puerto.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo (CLPC), a través de su Subcomisión de Accesibilidad, continúa coordinando acciones para mejorar las condiciones de circulación y seguridad vial en los accesos al Puerto de Coquimbo, especialmente durante el período de mayor actividad logística.',
      'Entre las medidas abordadas se encuentran la reposición de señalética y demarcación de zonas de “No Estacionar”, el refuerzo de la coordinación para la gestión de flujos de camiones y el seguimiento de las condiciones de acceso. Estas acciones buscan contribuir a una circulación más ordenada y a una mejor convivencia entre el tránsito portuario y el entorno urbano.',
      'Adicionalmente, se analizará la factibilidad de habilitar un tramo de uso exclusivo para camiones, incorporar nuevas cámaras de monitoreo y evaluar alternativas para mejorar los tiempos de ingreso, incluida la eventual habilitación de una puerta adicional. Estas últimas iniciativas se encuentran en etapa de evaluación y no deben entenderse como obras o medidas ya implementadas.',
      'El trabajo considera la coordinación con los actores públicos y privados vinculados a la operación, con foco en anticipar situaciones de congestión y fortalecer la seguridad de los usuarios de la vía.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Subcomisión de Accesibilidad',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_subcomisi%C3%B3n-de-accesibilidad-sesion%C3%B3-para-activity-7518380445034774528-rrgo',
    image: 'https://media.licdn.com/dms/image/v2/D4D22AQHTOdHmiqblug/feedshare-shrink_800/B4DaFanLExHoAo-/0/1792521581176?e=2147483647&v=beta&t=1bPa02Z4Uj5aagJBcjv5vWt0qy9spzkD7EQgbJKQss8',
    images: ['https://media.licdn.com/dms/image/v2/D4D22AQHTOdHmiqblug/feedshare-shrink_800/B4DaFanLExHoAo-/0/1792521581176?e=2147483647&v=beta&t=1bPa02Z4Uj5aagJBcjv5vWt0qy9spzkD7EQgbJKQss8'],
  },

  {
    slug: 'clpc-radio-guayacan-balance-2026',
    title: 'CLPC compartió en Radio Guayacán su balance de trabajo 2026',
    date: '2026-12-29',
    category: 'Comunidad',
    excerpt:
      'La comunidad conversó sobre las acciones realizadas durante 2026 y los desafíos para seguir fortaleciendo el comercio exterior y la economía regional.',
    content: [
      'Representantes de la Comunidad Logística Portuaria Coquimbo (CLPC) participaron en el programa “Mira Quién Habla” de Radio Guayacán, donde compartieron parte del trabajo desarrollado durante 2026 y los desafíos para el nuevo año.',
      'La conversación permitió acercar a la audiencia el quehacer de la comunidad y las acciones de coordinación que impulsa junto a los actores públicos y privados de la cadena logística, en favor del comercio exterior y del dinamismo de la economía regional.',
      'La CLPC agradeció a Radio Guayacán por abrir este espacio de difusión para que más personas conozcan el trabajo que se realiza en el sistema logístico-portuario de Coquimbo.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Participación en Radio Guayacán',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_estuvimos-en-radio-guayac%C3%A1n-la-semana-pasada-activity-7543692199889170432-tL2j',
    images: ["https://dms.licdn.com/playlist/vid/v2/D4D05AQFkjFcJSC6eTQ/thumbnail-with-play-button-overlay-high/B4DaLCT_PoIgC4-/0/1798556352592?e=2147483647&v=beta&t=qdoMVCmRm-w_gM0vNtijWS06Blw71neJT7gunUgZ3dM"],
  },
  {
    slug: 'cambio-mando-capitania-puerto-coquimbo-2026',
    title: 'CLPC acompañó el cambio de mando en la Capitanía de Puerto de Coquimbo',
    date: '2026-12-16',
    category: 'Comunidad',
    excerpt:
      'La comunidad agradeció la gestión del capitán saliente, Daniel Sarzosa, y dio la bienvenida al nuevo capitán, Francisco Briones García.',
    content: [
      'La Comunidad Logística Portuaria Coquimbo (CLPC) reconoció la labor del Capitán de Corbeta Litoral Daniel Sarzosa, quien concluyó dos años como Capitán de Puerto de Coquimbo, agradeciendo su trayectoria y el trabajo coordinado con los distintos actores del borde costero.',
      'Asimismo, la comunidad dio la bienvenida al Capitán de Corbeta Litoral Francisco Briones García, quien asumió como nuevo Capitán de Puerto, y le deseó éxito en sus funciones.',
      'La CLPC reafirmó su disposición a continuar colaborando con la Autoridad Marítima para contribuir a una actividad portuaria segura, coordinada y vinculada con la comunidad.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Cambio de mando en la Capitanía de Puerto',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_cambio-de-mando-en-la-capitan%C3%ADa-de-puerto-activity-7539054648058478592-TQzX',
    images: ["https://media.licdn.com/dms/image/v2/D4D22AQEnHQhG3skTEQ/feedshare-image-high-res/B4DaKAaQIJH8AU-/0/1797450695815?e=2147483647&v=beta&t=KEkVexNzTLeQJ3_Byi5G5dUtjw5aZ8oiU7IQq8lwXkk"],
  },
  {
    slug: 'inicio-temporada-hortofruticola-2026-2027',
    title: 'CLPC coordinó la jornada de inicio de la temporada hortofrutícola 2026–2027',
    date: '2026-12-10',
    category: 'Operaciones',
    excerpt:
      'La jornada informativa reunió a servicios públicos y actores privados para coordinar los procesos de exportación y preparación de la temporada frutícola.',
    content: [
      'El 10 de diciembre, la Comunidad Logística Portuaria Coquimbo (CLPC), junto al Comité Portuario de Coordinación de Servicios Públicos, realizó la jornada informativa y de coordinación que da inicio a la temporada de exportación frutícola 2026–2027. La actividad se desarrolló en formato híbrido en el Terminal de Pasajeros del Puerto de Coquimbo.',
      'Durante el encuentro, Aduanas y el Servicio Agrícola y Ganadero (SAG) expusieron aspectos de su competencia en el proceso exportador. Terminal Puerto Coquimbo (TPC) abordó materias operativas, de seguridad e informática, mientras que FYGROUP explicó el funcionamiento de la Zona de Regulación de Frecuencia (ZRF) de camiones.',
      'La jornada permitió recoger consultas de los asistentes, que serían abordadas por la comunidad en el trabajo de las semanas siguientes. Estas instancias buscan fortalecer la articulación entre los actores públicos y privados vinculados a la cadena logística, de cara a una temporada que requiere coordinación y comunicación permanente.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Inicio de temporada hortofrutícola 2026–2027',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_comenz%C3%B3-la-temporada-hortofrut%C3%ADcola-2026-activity-7537267727443460096-neet',
    images: [
      "https://media.licdn.com/dms/image/v2/D4D22AQETD2kXSLf3Pg/feedshare-shrink_800/B4DaJnBCROJ4Ag-/0/1797024654708?e=2147483647&v=beta&t=1vqumSoMP8u4xYeS_5HoufaEF_g4RNdwjdlkCwI0-vU",
      "https://media.licdn.com/dms/image/v2/D4D22AQEROJwGXKV6CA/feedshare-shrink_800/B4DaJnBDhXJIAg-/0/1797024660163?e=2147483647&v=beta&t=aFVJEYYTabr4w8U1Jk7VGJ4nw24F-oKJOybq0htHNLg",
      "https://media.licdn.com/dms/image/v2/D4D22AQEzpEIhViAvSw/feedshare-shrink_1280/B4DaJnBCNIHIAM-/0/1797024654402?e=2147483647&v=beta&t=mOLbXEU-SaHNFmfU47OOB8mDIY3UD9i1IcFNW2qFTaQ"
    ],
  },
  {
    slug: 'clpc-expo-congreso-citricos-2026',
    title: 'CLPC participó en Expo & Congreso Cítricos 2026 en Ovalle',
    date: '2026-12-03',
    category: 'Encuentros',
    excerpt:
      'La CLPC fue colaboradora de la Expo & Congreso Cítricos 2026, encuentro que reunió a especialistas para abordar mercados, calidad, postcosecha, riego, nutrición, variedades y nuevas tecnologías.',
    content: [
      'La Comunidad Logística Portuaria Coquimbo (CLPC) participó como colaboradora en la Expo & Congreso Cítricos 2026, organizada por el Comité de Cítricos de Frutas de Chile y realizada en Ovalle el 3 de diciembre.',
      'El encuentro reunió a especialistas nacionales e internacionales para abordar temas clave para el sector, entre ellos mercados, calidad y postcosecha, riego, nutrición, nuevas variedades y tecnologías como el uso de drones.',
      'La CLPC asistió junto a Terminal Puerto Coquimbo (TPC), en una instancia que permitió acercar al mundo productivo y logístico. La competitividad de la fruta se construye en el huerto y también en cada eslabón que permite que llegue a destino en óptimas condiciones.',
      'La comunidad agradeció la invitación y reafirmó su compromiso con una cadena logística articulada al servicio del desarrollo de la Región de Coquimbo.',
    ],
    sourceLabel: 'LinkedIn oficial de CLPC · Expo & Congreso Cítricos 2026',
    sourceUrl: 'https://es.linkedin.com/posts/comunidad-log%C3%ADstica-puerto-coquimbo_clpc-estuvo-presente-en-expo-congreso-activity-7541229240952729600-lnw_',
    images: [
          "https://media.licdn.com/dms/image/v2/D4D22AQHS-tPVrp8HRg/feedshare-image-high-res/B4DaKfUCHbJIAU-/0/1797969158917?e=2147483647&v=beta&t=vK9UmRm-nVze3XMeFIoin7WcH8r_2gFBUD-gv2Y_Qn0",
          "https://media.licdn.com/dms/image/v2/D4D22AQE4sEDcSNVKMA/feedshare-image-high-res/B4DaKfUCGuHIAU-/0/1797969159040?e=2147483647&v=beta&t=4I4ijiqRSHqlBYxcOJ-G7HcPUFZ3IjssZsCm0LqlPls"
    ],
  },
  {
    slug: 'cuarta-sesion-consejo-coordinacion-ciudad-puerto-2026',
    title: 'CLPC participó en la cuarta sesión anual del Consejo de Coordinación Ciudad Puerto',
    date: '2026-12-09',
    category: 'Encuentros',
    excerpt:
      'La sesión abordó materias de accesibilidad regional, gestión vehicular, borde costero y coordinación de iniciativas vinculadas al desarrollo portuario.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo (CLPC) participó en la cuarta sesión anual del Consejo de Coordinación Ciudad Puerto, instancia de articulación entre actores públicos y privados para abordar desafíos compartidos del sistema portuario y su relación con la ciudad.',
      'Durante la reunión se revisaron materias relacionadas con la accesibilidad regional y la gestión vehicular, además de iniciativas y temas de coordinación asociados al borde costero, el Mercado del Mar, el Sitio de Inspección USDA, el Seminario Internacional de Ingeniería y Operación Portuaria (SIOP) 2026, la temporada de cruceros y el Comité Agua Negra.',
      'La instancia permitió dar continuidad al diálogo y a la coordinación interinstitucional sobre asuntos relevantes para la conectividad, la actividad portuaria y el desarrollo de Coquimbo.',
    ],
    images: ["https://media.licdn.com/dms/image/v2/D4D22AQHMObtQFPVmRA/feedshare-shrink_800/B4DaKkRzcbJgAg-/0/1798052460753?e=2147483647&v=beta&t=OmeSe9wPA6H6cJDmrv2CfRzma9SWwkKVzkqzuwQ6QeE"],
    sourceLabel: 'LinkedIn oficial de CLPC · 4.ª sesión del Consejo Ciudad Puerto',
    sourceUrl: 'https://cl.linkedin.com/company/comunidad-log%C3%ADstica-puerto-coquimbo',
  },
  {
    images: ["https://media.licdn.com/dms/image/v2/D4D22AQE1DZtX64s_-Q/feedshare-image-high-res/B4DaHq7.wGGYAQ-/0/1794942954748?e=2147483647&v=beta&t=pSSTT0465Jm7vxFBH7krg9o0pbyG3HO_uozDaI2XqTs"],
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

  {
    slug: 'clpc-cierre-segundo-ano-red-proveedores-corfo',
    title: 'CLPC cerró el segundo año del proyecto Red de Proveedores de CORFO',
    date: '2026-08-19',
    category: 'Operaciones',
    excerpt:
      'El programa desarrolló 14 iniciativas para fortalecer a empresas proveedoras y avanzar en transformación digital, trazabilidad, vinculación y sostenibilidad del sistema logístico-portuario.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo (CLPC) culminó el segundo año de ejecución del proyecto “Aumentar las capacidades de empresas proveedoras para el desarrollo y conservación del Puerto de Coquimbo”, iniciativa apoyada por CORFO, administrada por Codesser y con Empresa Portuaria Coquimbo (EPCO) como entidad mandante.',
      'El programa contempló una inversión total de $60 millones, de los cuales CORFO aportó $30 millones y el monto restante fue financiado por empresas del rubro portuario integrantes de la CLPC. La actividad de cierre se realizó en el Terminal de Pasajeros de TPC y reunió a representantes del sector público y privado, empresas proveedoras y actores del comercio exterior regional.',
      'Durante el segundo año se desarrollaron 14 iniciativas, entre ellas mesas de trabajo sobre transformación digital, un sistema piloto de seguimiento digital de fruta y otros productos de exportación, charlas sobre procesos de exportación e importación, vinculación con la academia, mejoras de acceso a las instalaciones y acciones de economía circular y sustentabilidad.',
      'Las empresas beneficiadas se relacionan principalmente con la exportación de frutas, productos del mar y transporte. El trabajo busca fortalecer sus capacidades y contribuir a una operación portuaria más eficiente, competitiva y sostenible.',
      'La CLPC proyecta dar continuidad a esta colaboración y profundizar las iniciativas desarrolladas junto a proveedores, exportadores, empresas e instituciones de la región.'
    ],
    sourceLabel: 'PortalPortuario · 19 de agosto de 2026',
    sourceUrl: 'https://portalportuario.cl/corfo-y-comunidad-logistica-portuaria-de-coquimbo-desarrollan-acciones-para-impulsar-competitividad/',
    image: 'https://portalportuario.cl/wp-content/uploads/2026/08/corfo-coquimbo-420x280.jpg',
    images: ['https://portalportuario.cl/wp-content/uploads/2026/08/corfo-coquimbo-420x280.jpg'],

  },
  {
    slug: 'clpc-participa-fruittrade-2026',
    title: 'CLPC y TPC promovieron el Puerto de Coquimbo en Fruittrade 2026',
    date: '2026-10-07',
    category: 'Encuentros',
    excerpt:
      'La participación permitió conversar con productores y exportadores sobre sus necesidades logísticas y las alternativas para embarcar fruta desde la región.',
    content: [
      'Terminal Puerto Coquimbo (TPC) y la Comunidad Logística Portuaria de Coquimbo (CLPC) participaron en Fruittrade 2026, convención de la fruticultura chilena organizada por Fedefruta, que reunió a productores, exportadores y otros actores de la cadena.',
      'Durante el encuentro, ambas organizaciones conversaron con representantes de la industria sobre sus necesidades logísticas para las próximas temporadas y sobre la posibilidad de utilizar el Puerto de Coquimbo como alternativa para embarcar fruta hacia los mercados internacionales.',
      'La gerenta de la CLPC, Benita Monárdez, destacó que estos espacios permiten fortalecer los vínculos con la industria frutícola y reafirmar el aporte de la logística portuaria de Coquimbo a la competitividad de las exportaciones.',
      'La participación se enmarcó en el trabajo de colaboración entre el terminal y la comunidad logística para acercar la producción regional a soluciones portuarias eficientes y competitivas.'
    ],
    sourceLabel: 'Agenda Logística · 7 de octubre de 2026',
    sourceUrl: 'https://www.agendalogistica.cl/comunidad-logistica-exportaciones-frutas/tpc-y-clpc-presentan-a-coquimbo-como-alternativa-para-la-fruta/2191691',
    image: 'https://image.agendalogistica.cl/2191714.webp?croph=76.10&cropw=100.00&format=jpg&height=548&imageId=2191714&width=960&x=0.00&y=23.90',
    images: ['https://image.agendalogistica.cl/2191714.webp?croph=76.10&cropw=100.00&format=jpg&height=548&imageId=2191714&width=960&x=0.00&y=23.90'],

  },
  {
    slug: 'clpc-mesa-trabajo-temporada-citricos-2026',
    title: 'CLPC coordinó con el sector exportador la próxima temporada de cítricos',
    date: '2026-04-09',
    category: 'Operaciones',
    excerpt:
      'La segunda mesa de trabajo reunió a actores públicos y privados para revisar proyecciones productivas, necesidades logísticas y opciones para dar continuidad a los embarques.',
    content: [
      'La Comunidad Logística Portuaria de Coquimbo (CLPC), con el apoyo de Broom Logistics, organizó la segunda mesa de trabajo del sector exportador de cítricos para fortalecer la coordinación entre actores públicos y privados de cara a la próxima temporada.',
      'La actividad se desarrolló en las instalaciones de Broom Logistics e incluyó presentaciones de Frutas de Chile y Terminal Puerto Coquimbo (TPC), en las que se revisaron el escenario del sector, las proyecciones productivas, las necesidades logísticas y las oportunidades para mejorar la competitividad de las exportaciones regionales.',
      'Uno de los temas centrales fue evaluar la posibilidad de contar con un servicio marítimo permanente que permita extender las exportaciones más allá del período de mayor actividad de las clementinas. Para avanzar en esa dirección, los participantes destacaron la importancia de consolidar cargas por el Puerto de Coquimbo y mejorar la planificación entre productores, exportadores y operadores portuarios.',
      'En la jornada participaron ProChile, Westfalia, Dole Chile, Sert Chile, Hernani Ltda., Agrotramp, Exportadora Rosales, Agrícola Oasis y Exportadora Valle del Limarí, entre otros actores del rubro.'
    ],
    sourceLabel: 'PortalPortuario · 9 de abril de 2026',
    sourceUrl: 'https://portalportuario.cl/comunidad-logistica-portuaria-de-coquimbo-coordina-proxima-temporada-exportadora-de-citricos/',
    image: 'https://portalportuario.cl/wp-content/uploads/2026/04/2-420x315.jpeg',
    images: ['https://portalportuario.cl/wp-content/uploads/2026/04/2-420x315.jpeg'],

  },
  {
    slug: 'entrevista-benita-monardez-ultima-milla-puerto-coquimbo',
    title: 'Benita Monárdez aborda los desafíos de conectividad y última milla del Puerto de Coquimbo',
    date: '2026-12-18',
    category: 'Operaciones',
    excerpt:
      'La gerenta de la CLPC explicó las medidas de coordinación para la temporada frutícola y planteó desafíos de seguridad vial, infraestructura, integración digital y conectividad regional.',
    content: [
      'En una entrevista con Agenda Logística publicada el 18 de diciembre de 2026, Benita Monárdez, gerenta de la Comunidad Logística Portuaria Coquimbo (CLPC), abordó la preparación de la temporada de exportaciones frutícolas y los desafíos de conectividad que enfrenta el Puerto de Coquimbo.',
      'Entre las medidas descritas como activadas o en curso se encuentran la mesa de accesibilidad, un canal de coordinación por WhatsApp con la Unión Operativa de Tránsito y Carabineros, y trabajos con el municipio y la Dirección de Tránsito para repintar soleras y reponer señalética. También se informó la reactivación de la zona de regulación de frecuencia de camiones en El Panul para ordenar las llegadas al puerto.',
      'La entrevista identificó además desafíos que requieren trabajo futuro: mejorar la seguridad de las zonas de estacionamiento de camiones, avanzar en infraestructura de última milla, integrar digitalmente a los participantes de la cadena y fortalecer la conectividad con Argentina mediante el corredor de Agua Negra. La propuesta de revisar los criterios de evaluación de proyectos y las conversaciones para atraer una tercera línea naviera fueron planteadas como gestiones o aspiraciones, no como medidas ya implementadas.',
      'Monárdez señaló que, al momento de la entrevista, operaban dos líneas navieras —Maersk y Cool Carriers— y que se mantenían conversaciones para incorporar una tercera alternativa.',
    ],
    sourceLabel: 'Agenda Logística · Entrevista a Benita Monárdez · 18 de diciembre de 2026',
    sourceUrl: 'https://www.agendalogistica.cl/cadena-logistica-comunidad-logistica-conectividad/los-puertos-de-uso-publico-tenemos-ultimas-millas-muy-congestionadas/2226729',
    image: 'https://image.agendalogistica.cl/2226748.webp?croph=44.25&cropw=100.00&format=jpg&height=548&imageId=2226748&width=960&x=0.00&y=18.20',
    images: ['https://image.agendalogistica.cl/2226748.webp?croph=44.25&cropw=100.00&format=jpg&height=548&imageId=2226748&width=960&x=0.00&y=18.20'],
  },
];
