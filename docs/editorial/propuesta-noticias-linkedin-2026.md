# Propuesta editorial — publicaciones LinkedIn CLPC (abril–diciembre 2026)

**Estado:** propuesta interna para revisión. No publicar ni desplegar sin autorización expresa.  
**Base:** revisión de solo lectura del feed público de LinkedIn de CLPC, realizada con sesión guardada, y contraste con `src/data/news.ts` de `main`.  
**Alcance:** abril a diciembre de 2026. Las fechas del feed son relativas; especialmente las etiquetas «8 meses» pueden corresponder al límite abril/mayo. El inventario es parcial en textos, enlaces e imágenes: no se presenta como registro exhaustivo.

## Criterio editorial

- Crear una noticia independiente solo cuando aporte un hecho, resultado o hito distinto de los ya publicados.
- Agrupar publicaciones repetidas sobre una misma actividad (convocatoria, desarrollo, cierre) en una sola noticia.
- No convertir saludos protocolares ni publicaciones de difusión en noticias independientes, salvo que exista un valor informativo adicional.
- No reutilizar fotografías genéricas ni asociar imágenes sin comprobar su pertenencia al post.
- No usar URLs CDN de LinkedIn con firma temporal como alojamiento permanente. Las imágenes deben descargarse y verificarse, o recibirse como archivos originales, antes de agregarlas al repositorio.
- No completar datos ausentes con suposiciones. Donde el permalink, fecha exacta o texto no se recuperó, queda expresamente indicado.

## 1. Noticias nuevas recomendadas

### Prioridad alta

| Tema / título de trabajo | Fecha | Tratamiento propuesto | Estado de evidencia y tareas |
|---|---|---|---|
| **CLPC conmemoró nueve años de trabajo colaborativo por el Puerto de Coquimbo** | Septiembre 2026 (fecha exacta por confirmar) | Noticia institucional breve sobre trayectoria, propósito y colaboración público-privada. | Se identificó publicación de aniversario en el feed. Texto completo, permalink y fotos originales no recuperados en esta revisión. Solicitar/recuperar fuente original antes de redactar la versión final. |
| **Proyecto CORFO Red Proveedores: cierre de su segundo año de trabajo** | Agosto 2026 (fecha exacta por confirmar) | Noticia de resultados, actividades y aprendizajes del proyecto, evitando atribuir resultados no documentados. | Se identificó publicación de cierre de año 2. Hay fotografías identificadas en el inventario anterior, pero los originales y el detalle de resultados deben verificarse. |
| **CLPC avanzó en la coordinación de la transformación digital de la cadena logística** | Junio 2026 (fecha exacta por confirmar) | Noticia sobre la segunda sesión de la Mesa de Transformación Digital, objetivos y acuerdos efectivamente comunicados. | Tema localizado en el feed; faltan texto completo, fecha exacta, permalink y evidencia de acuerdos. |
| **Coquimbo abordó los desafíos logísticos tras el sistema frontal** | Julio 2026 (fecha exacta por confirmar) | Noticia de actualidad sobre continuidad operacional y coordinación, solo si la publicación contiene información propia suficiente. | Se identificaron entrevistas/publicaciones de Agenda Logística sobre temporal y logística. Recuperar nota original y confirmar qué parte corresponde a CLPC. |
| **CLPC participó en Fruittrade 2026** | Octubre 2026 (fecha exacta por confirmar) | Noticia de vinculación con exportadores y promoción de la cadena logística regional. | Tema localizado en el inventario. Contrastar participación, rol de CLPC y fotografías originales antes de redactar. |
| **CLPC acercó la actividad portuaria a estudiantes y jóvenes de la región** | Octubre 2026 (fecha exacta por confirmar) | Agrupar actividades educativas/CTCI y visitas, siempre que correspondan a una misma línea o ciclo. Si son actividades independientes con suficiente contenido, separar. | Se identificaron jornada CTCI, visitas educativas y otras actividades. No agrupar sin confirmar participantes, instituciones y fechas de cada actividad. |
| **CLPC y actores regionales impulsaron la agenda de conectividad por el Paso de Agua Negra** | Abril 2026 (fechas exactas por confirmar) | Noticia sobre reuniones CORPAN y agenda de integración binacional; consolidar publicaciones repetidas en un único relato cronológico. | Se encontraron dos publicaciones de CLPC sobre CORPAN/Multigremial casi idénticas y otra sobre reunión en TPC. Posible duplicación editorial; verificar cuál es la versión definitiva. |

### Prioridad media

| Tema / título de trabajo | Fecha | Tratamiento propuesto | Estado de evidencia y tareas |
|---|---|---|---|
| **CLPC participó en la segunda mesa de trabajo de la temporada de cítricos** | Abril/mayo 2026 (frontera temporal incierta) | Noticia sobre coordinación con exportadores, productores, TPC y ProChile. | Se identificó carrusel de cuatro imágenes. La etiqueta «8 meses» no permite fijar abril o mayo; confirmar fecha y originales. |
| **CLPC fortaleció el vínculo entre el puerto y la formación técnico-profesional** | Abril/mayo 2026 (frontera temporal incierta) | Evaluar una noticia sobre visita/actividad con CEDUC-UCN y TPC. | Se identificó actividad de aniversario de CEDUC-UCN con dos imágenes; la fecha relativa puede corresponder a fines de abril o inicios de mayo. |
| **Coquimbo cerró la temporada de cruceros 2025–2026 con más de 18 mil turistas** | Abril 2026 (fecha exacta por confirmar) | Noticia de balance de temporada, con cifras y coordinación interinstitucional. | Publicación propia detectada. El feed muestra el dato de más de 18 mil turistas y cierre al 31 de marzo; confirmar cifra y alcance con fuente institucional antes de publicarla. |
| **CLPC y actores regionales impulsaron la coordinación de la temporada de cítricos** | Mayo 2026 (fecha exacta por confirmar) | Solo crear si es distinta de la segunda mesa identificada en abril/mayo y aporta hechos adicionales. | Evitar duplicar la noticia de la segunda mesa de cítricos. |
| **Vinculación entre academia y sectores productivos** | Abril 2026 (fecha incierta) | Integrar como contexto en la noticia educativa si corresponde a la misma actividad; no crear una noticia separada por ahora. | Texto truncado en LinkedIn y relación exacta con la visita CEDUC-UCN no confirmada. |

## 2. Noticias existentes que conviene ampliar o revisar

| Noticia existente en `news.ts` | Ajuste recomendado | Condición |
|---|---|---|
| **Tercer Encuentro Nacional de Comunidades Logísticas Portuarias** | Considerar una galería más completa y reflejar convocatoria, desarrollo y cierre en una sola noticia. | La publicación de LinkedIn mostró un carrusel de 13 fotografías. Recuperar y verificar originales antes de ampliar la galería. |
| **Panel SIOP 2026 sobre gobernanza e integración** | Comprobar si el contenido de la noticia cubre el panel y las publicaciones de difusión sin repetirlas. | Usar solo imágenes propias del panel y confirmar nombres/cargos con fuente del evento. |
| **Plan de Logística Colaborativa 2026–2027** | Mantener en una sola noticia la presentación inicial y avances posteriores, diferenciando claramente acciones realizadas de acciones planificadas. | Evitar crear entradas separadas para cada post de convocatoria o seguimiento. |
| **Temporada de cruceros 2026–2027** | Mantener separada de la noticia de cierre de temporada 2025–2026. | Son temporadas distintas; no mezclar cifras ni imágenes. |
| **La Industria en la Sala** | Completar la galería con las dos fotografías originales que el usuario confirmó en Drive; descartar la tercera. | PR #12 sigue abierto. Las dos imágenes de Drive todavía deben descargarse e inspeccionarse para verificar que son las fotografías correctas y alojarlas localmente. No fusionar PR #12 todavía. |
| **Accesibilidad y seguridad vial en los accesos al puerto** | Mantener la noticia actual; revisar si existen fotos adicionales de la publicación original que puedan incorporarse. | Las imágenes deben corresponder a esa actividad y no a otra publicación. |

## 3. Publicaciones que no recomiendo convertir en noticias independientes

- Saludos de aniversario a empresas socias (por ejemplo, Ultramar, Terminal Puerto Coquimbo y Sociedad Agrícola del Norte), salvo que incluyan un hito o anuncio adicional.
- Saludos institucionales, navideños y publicaciones protocolares.
- Publicaciones de convocatoria o promoción del SIOP y del Tercer Encuentro cuando el evento ya tiene una noticia consolidada.
- Publicaciones «¿Sabías qué?» mientras no se recupere su contenido completo y se determine si aportan información nueva.
- Reposts de otras organizaciones, salvo que la participación de CLPC sea sustantiva y pueda documentarse.

## 4. Hallazgos de abril 2026 que requieren especial cautela

Se identificaron aproximadamente 15 entradas en el bloque de abril, pero varias aparecen con «8 meses» o «9 meses», sin fecha exacta. Entre ellas:

- Felicitación por el 14.º aniversario de Terminal Puerto Coquimbo, cuyo texto menciona explícitamente el 1 de abril.
- Cierre de temporada de cruceros 2025–2026.
- Publicaciones sobre CORPAN y el Paso de Agua Negra, incluidas dos versiones muy similares.
- Dos entradas «¿Sabías qué?» cuyo texto completo no se recuperó.
- Publicación compartida de TPC sobre seguridad y salud laboral.
- Saludo por el 99.º aniversario de CLPC.
- Publicación sobre medidas para fortalecer volúmenes de carga, enlazada a PortalPortuario.
- Actividades de vinculación académica y segunda mesa de cítricos, en el límite abril/mayo.

No se recomienda transformar este bloque directamente en noticias sin resolver duplicados, fechas y textos truncados.

## 5. Pendientes de verificación antes de redactar y cargar imágenes

1. Recuperar permalink/URN de cada publicación propia cuando LinkedIn lo permita; en la revisión el feed no expuso la mayoría de ellos.
2. Confirmar fechas exactas, especialmente las entradas etiquetadas «8 meses».
3. Recuperar textos completos que aparecieron truncados con «…más».
4. Obtener archivos originales de fotografías; no conservar como solución definitiva URLs CDN firmadas de LinkedIn.
5. Verificar visualmente cada fotografía contra la publicación correspondiente y seleccionar portada/galería.
6. Confirmar datos cuantitativos (visitantes, resultados de proyectos, toneladas, participantes) con publicaciones o fuentes institucionales.
7. Resolver las posibles publicaciones duplicadas de CORPAN y las variantes de participación en asuntos portuarios.

## 6. Orden sugerido de ejecución

1. Resolver las dos fotografías originales de «La Industria en la Sala» y completar PR #12.
2. Preparar primero las noticias de aniversario CLPC, cierre de Red Proveedores y transformación digital, una vez recuperadas sus fuentes completas.
3. Preparar Fruittrade, educación/CTCI y Paso de Agua Negra con sus fotografías verificadas.
4. Revisar y ampliar galerías del Tercer Encuentro y SIOP.
5. Evaluar los temas de temporada de cruceros 2025–2026 y mesa de cítricos después de confirmar fechas y cifras.

## 7. Estado y límites de esta propuesta

- Esta propuesta no modifica `src/data/news.ts` ni crea noticias visibles en el sitio.
- No se han descargado ni copiado imágenes desde LinkedIn/Drive en esta etapa.
- No se ha fusionado PR #12.
- No se ha ejecutado ningún despliegue.
- Las fechas sin día confirmado se mantienen como pendientes; no deben convertirse en fechas de publicación sin validación.
