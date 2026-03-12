export type DimensionKey =
  | 'culture'
  | 'strategy'
  | 'data'
  | 'technology'
  | 'execution';

export type OptionKey = 'a' | 'b' | 'c' | 'd';

export type QuestionOption = {
  key: OptionKey;
  text: string;
  score: number;
};

export type Question = {
  code: string;
  dimension: DimensionKey;
  text: string;
  options: QuestionOption[];
};

export const dimensionLabels: Record<DimensionKey, string> = {
  culture: 'Cultura y toma de decisiones',
  strategy: 'Estrategia y posicionamiento',
  data: 'Uso de datos y medición',
  technology: 'Tecnología y herramientas',
  execution: 'Ejecución y campañas'
};

export const questions: Question[] = [
  {
    code: 'q01',
    dimension: 'culture',
    text: 'Cuando surge una nueva iniciativa de marketing importante, ¿cómo suele iniciarse?',
    options: [
      { key: 'a', text: 'Se define principalmente dentro del equipo de marketing y luego se comparte con otras áreas.', score: 2 },
      { key: 'b', text: 'Se conversa con otras áreas antes de avanzar para entender prioridades del negocio.', score: 4 },
      { key: 'c', text: 'La iniciativa suele surgir desde dirección o desde áreas comerciales.', score: 1 },
      { key: 'd', text: 'Marketing propone ideas que luego se ajustan según prioridades de la empresa.', score: 3 }
    ]
  },
  {
    code: 'q02',
    dimension: 'culture',
    text: 'Cuando marketing propone una inversión relevante, ¿qué ocurre habitualmente?',
    options: [
      { key: 'a', text: 'Se analiza dentro de marketing y luego se valida con dirección.', score: 3 },
      { key: 'b', text: 'La decisión se toma en conjunto con otras áreas de la empresa.', score: 4 },
      { key: 'c', text: 'Marketing puede avanzar dentro de un presupuesto previamente definido.', score: 4 },
      { key: 'd', text: 'La propuesta se discute caso por caso según el contexto del negocio.', score: 2 }
    ]
  },
  {
    code: 'q03',
    dimension: 'culture',
    text: 'Cuando aparece una propuesta de comunicación o campaña diferente a lo habitual, ¿qué suele pasar?',
    options: [
      { key: 'a', text: 'Se evalúa en función de riesgos, tiempos y recursos antes de avanzar.', score: 3 },
      { key: 'b', text: 'Se prioriza continuar con formatos ya conocidos.', score: 1 },
      { key: 'c', text: 'Se prueban algunas iniciativas nuevas en contextos específicos.', score: 4 },
      { key: 'd', text: 'Se analizan distintas alternativas antes de decidir si se implementa.', score: 2 }
    ]
  },
  {
    code: 'q04',
    dimension: 'culture',
    text: 'Cuando distintas áreas hablan sobre la marca, ¿qué suele suceder?',
    options: [
      { key: 'a', text: 'Cada área suele referirse a la marca según su función o perspectiva.', score: 1 },
      { key: 'b', text: 'Existen algunas ideas comunes, aunque no siempre se expresan igual.', score: 2 },
      { key: 'c', text: 'Hay lineamientos generales que la mayoría reconoce.', score: 3 },
      { key: 'd', text: 'La forma de describir la marca surge principalmente desde marketing.', score: 2 }
    ]
  },
  {
    code: 'q05',
    dimension: 'culture',
    text: 'Cuando marketing necesita coordinar acciones con otras áreas, ¿cómo suele darse esa interacción?',
    options: [
      { key: 'a', text: 'Se trabaja en proyectos conjuntos según la necesidad.', score: 3 },
      { key: 'b', text: 'Cada área participa según su rol en momentos específicos.', score: 2 },
      { key: 'c', text: 'La coordinación ocurre principalmente cuando surge un requerimiento puntual.', score: 1 },
      { key: 'd', text: 'Existen espacios o instancias donde distintas áreas participan del proceso.', score: 4 }
    ]
  },
  {
    code: 'q06',
    dimension: 'strategy',
    text: 'Cuando se define el plan de marketing del año, ¿cómo suele hacerse?',
    options: [
      { key: 'a', text: 'Se construye a partir de prioridades comerciales y fechas relevantes.', score: 2 },
      { key: 'b', text: 'Se revisan objetivos del negocio antes de definir acciones.', score: 4 },
      { key: 'c', text: 'Se arma principalmente desde marketing y luego se ajusta.', score: 3 },
      { key: 'd', text: 'Se combinan metas comerciales, iniciativas de marca y acciones tácticas.', score: 4 }
    ]
  },
  {
    code: 'q07',
    dimension: 'strategy',
    text: 'Cuando se revisa la estrategia de marca, ¿cómo suele ocurrir?',
    options: [
      { key: 'a', text: 'Se revisa en momentos específicos del negocio o cambios importantes.', score: 2 },
      { key: 'b', text: 'Se realizan ajustes durante el año según necesidades del mercado.', score: 3 },
      { key: 'c', text: 'Se revisa periódicamente como parte de la planificación.', score: 4 },
      { key: 'd', text: 'Se evalúa cuando se inicia una nueva campaña o etapa de comunicación.', score: 1 }
    ]
  },
  {
    code: 'q08',
    dimension: 'strategy',
    text: 'Cuando la empresa analiza su posición frente a competidores, ¿qué suele ocurrir?',
    options: [
      { key: 'a', text: 'Se observan acciones de otras marcas cuando aparece alguna iniciativa relevante.', score: 2 },
      { key: 'b', text: 'Se revisa información del mercado en momentos puntuales.', score: 3 },
      { key: 'c', text: 'Se conversa internamente sobre cómo se posiciona la empresa frente a otros actores.', score: 2 },
      { key: 'd', text: 'Se utilizan distintas fuentes para entender cómo se mueve la categoría.', score: 4 }
    ]
  },
  {
    code: 'q09',
    dimension: 'strategy',
    text: 'Cuando se definen prioridades de marketing, ¿qué factores suelen influir más?',
    options: [
      { key: 'a', text: 'Necesidades comerciales inmediatas.', score: 1 },
      { key: 'b', text: 'Información disponible del mercado o clientes.', score: 4 },
      { key: 'c', text: 'Experiencia del equipo y contexto competitivo.', score: 3 },
      { key: 'd', text: 'Conversaciones entre áreas sobre prioridades del negocio.', score: 4 }
    ]
  },
  {
    code: 'q10',
    dimension: 'strategy',
    text: 'Cuando la empresa piensa en el futuro de la marca, ¿qué suele pasar?',
    options: [
      { key: 'a', text: 'Se discute principalmente en momentos de planificación.', score: 3 },
      { key: 'b', text: 'Se conversa en función de cambios del mercado o nuevas oportunidades.', score: 4 },
      { key: 'c', text: 'Surgen ideas desde distintas áreas según el contexto.', score: 2 },
      { key: 'd', text: 'Se revisa cuando aparecen proyectos relevantes para la empresa.', score: 2 }
    ]
  },
  {
    code: 'q11',
    dimension: 'data',
    text: 'Cuando se diseñan campañas o acciones de marketing, ¿qué tipo de información se utiliza con más frecuencia?',
    options: [
      { key: 'a', text: 'Información disponible de campañas anteriores.', score: 3 },
      { key: 'b', text: 'Datos que surgen de herramientas digitales o reportes.', score: 4 },
      { key: 'c', text: 'Experiencia del equipo y conocimiento del mercado.', score: 1 },
      { key: 'd', text: 'Combinación de distintos tipos de información según la iniciativa.', score: 4 }
    ]
  },
  {
    code: 'q12',
    dimension: 'data',
    text: 'Durante una campaña, ¿cómo suele seguirse su evolución?',
    options: [
      { key: 'a', text: 'Se revisan resultados cuando finaliza la campaña.', score: 1 },
      { key: 'b', text: 'Se observan algunos indicadores durante la ejecución.', score: 2 },
      { key: 'c', text: 'Se realizan revisiones periódicas según el tipo de campaña.', score: 4 },
      { key: 'd', text: 'Se analizan resultados si aparece alguna señal o cambio relevante.', score: 3 }
    ]
  },
  {
    code: 'q13',
    dimension: 'data',
    text: 'Cuando termina una campaña o iniciativa, ¿qué suele hacerse con la información generada?',
    options: [
      { key: 'a', text: 'Se comenta informalmente dentro del equipo.', score: 1 },
      { key: 'b', text: 'Se registran algunos resultados en reportes o presentaciones.', score: 2 },
      { key: 'c', text: 'Se revisan los datos para entender qué ocurrió.', score: 3 },
      { key: 'd', text: 'Se utilizan aprendizajes en campañas posteriores.', score: 4 }
    ]
  },
  {
    code: 'q14',
    dimension: 'data',
    text: 'Cuando marketing necesita información sobre el desempeño de acciones pasadas, ¿cómo suele acceder a ella?',
    options: [
      { key: 'a', text: 'A través de reportes o documentos generados por el equipo.', score: 2 },
      { key: 'b', text: 'Consultando datos en herramientas digitales.', score: 4 },
      { key: 'c', text: 'Revisando información que guardan distintas áreas.', score: 1 },
      { key: 'd', text: 'Analizando resultados disponibles según el canal utilizado.', score: 3 }
    ]
  },
  {
    code: 'q15',
    dimension: 'data',
    text: 'Cuando se toman decisiones de marketing, ¿qué rol suele tener la información disponible?',
    options: [
      { key: 'a', text: 'Sirve como referencia para discutir alternativas.', score: 2 },
      { key: 'b', text: 'Se consulta en algunas decisiones específicas.', score: 1 },
      { key: 'c', text: 'Se combina con experiencia y conocimiento del equipo.', score: 3 },
      { key: 'd', text: 'Se utiliza cuando existen datos disponibles sobre el tema.', score: 2 }
    ]
  },
  {
    code: 'q16',
    dimension: 'technology',
    text: '¿Cómo se gestiona hoy la información sobre clientes o prospectos?',
    options: [
      { key: 'a', text: 'Está distribuida entre distintas herramientas o documentos.', score: 1 },
      { key: 'b', text: 'Existe una herramienta principal que concentra parte de la información.', score: 3 },
      { key: 'c', text: 'Cada área administra la información que necesita.', score: 2 },
      { key: 'd', text: 'La información se reúne cuando es necesario para acciones específicas.', score: 2 }
    ]
  },
  {
    code: 'q17',
    dimension: 'technology',
    text: 'Cuando marketing necesita coordinar campañas en distintos canales, ¿qué suele ocurrir?',
    options: [
      { key: 'a', text: 'Cada canal se gestiona de forma relativamente independiente.', score: 1 },
      { key: 'b', text: 'Se coordinan acciones entre algunos canales principales.', score: 2 },
      { key: 'c', text: 'Se planifican campañas considerando varios canales al mismo tiempo.', score: 4 },
      { key: 'd', text: 'Se combinan distintos canales según la iniciativa.', score: 3 }
    ]
  },
  {
    code: 'q18',
    dimension: 'technology',
    text: 'Cuando el equipo necesita analizar resultados de marketing, ¿qué herramientas suele usar?',
    options: [
      { key: 'a', text: 'Reportes preparados manualmente.', score: 1 },
      { key: 'b', text: 'Datos disponibles en plataformas digitales.', score: 4 },
      { key: 'c', text: 'Información compartida entre distintas áreas.', score: 2 },
      { key: 'd', text: 'Combinación de herramientas según el tipo de análisis.', score: 3 }
    ]
  },
  {
    code: 'q19',
    dimension: 'technology',
    text: 'Cuando se incorporan nuevas herramientas o tecnologías, ¿cómo suele ocurrir?',
    options: [
      { key: 'a', text: 'Se adoptan cuando surge una necesidad específica.', score: 2 },
      { key: 'b', text: 'Se prueban algunas herramientas antes de implementarlas.', score: 4 },
      { key: 'c', text: 'Se evalúan opciones según proyectos o campañas.', score: 3 },
      { key: 'd', text: 'Se integran gradualmente según disponibilidad del equipo.', score: 2 }
    ]
  },
  {
    code: 'q20',
    dimension: 'technology',
    text: 'Cuando el equipo necesita automatizar tareas o procesos, ¿qué suele suceder?',
    options: [
      { key: 'a', text: 'Algunas tareas se realizan manualmente.', score: 1 },
      { key: 'b', text: 'Se utilizan herramientas en algunos procesos específicos.', score: 3 },
      { key: 'c', text: 'Se combinan tareas manuales con herramientas digitales.', score: 2 },
      { key: 'd', text: 'Se revisan procesos para decidir cómo realizarlos.', score: 4 }
    ]
  },
  {
    code: 'q21',
    dimension: 'execution',
    text: 'Cuando se desarrolla una idea creativa para una campaña, ¿cómo suele avanzar el proceso?',
    options: [
      { key: 'a', text: 'El equipo interno trabaja la idea y luego se ajusta con proveedores.', score: 2 },
      { key: 'b', text: 'Se construye en conjunto con agencias o colaboradores externos.', score: 4 },
      { key: 'c', text: 'Se adapta a partir de lineamientos existentes.', score: 3 },
      { key: 'd', text: 'Se revisa entre varias áreas antes de implementarse.', score: 2 }
    ]
  },
  {
    code: 'q22',
    dimension: 'execution',
    text: 'Cuando una campaña necesita ajustes durante su ejecución, ¿qué suele ocurrir?',
    options: [
      { key: 'a', text: 'Se realizan cambios si aparecen señales claras.', score: 3 },
      { key: 'b', text: 'Se esperan resultados finales antes de modificarla.', score: 1 },
      { key: 'c', text: 'Se ajusta según información disponible durante la campaña.', score: 4 },
      { key: 'd', text: 'Se discuten posibles cambios dentro del equipo.', score: 2 }
    ]
  },
  {
    code: 'q23',
    dimension: 'execution',
    text: 'Cuando se planifica la presencia de la marca en distintos canales, ¿qué suele suceder?',
    options: [
      { key: 'a', text: 'Se seleccionan canales según cada campaña.', score: 3 },
      { key: 'b', text: 'Se priorizan los canales más habituales de la empresa.', score: 1 },
      { key: 'c', text: 'Se combinan distintos canales según el objetivo.', score: 4 },
      { key: 'd', text: 'Se evalúa el contexto del mercado antes de elegirlos.', score: 2 }
    ]
  },
  {
    code: 'q24',
    dimension: 'execution',
    text: 'Cuando la empresa define a qué clientes o públicos dirigirse, ¿qué suele hacerse?',
    options: [
      { key: 'a', text: 'Se consideran perfiles generales del público.', score: 1 },
      { key: 'b', text: 'Se utilizan datos disponibles sobre clientes.', score: 4 },
      { key: 'c', text: 'Se combinan distintos criterios según el producto o servicio.', score: 3 },
      { key: 'd', text: 'Se analizan distintos segmentos antes de decidir.', score: 4 }
    ]
  },
  {
    code: 'q25',
    dimension: 'execution',
    text: 'Cuando se analiza el recorrido del cliente antes de comprar, ¿qué suele ocurrir?',
    options: [
      { key: 'a', text: 'Se discute en función de experiencias del equipo.', score: 1 },
      { key: 'b', text: 'Se revisa información de contacto con clientes.', score: 2 },
      { key: 'c', text: 'Se consideran distintos momentos del proceso de compra.', score: 4 },
      { key: 'd', text: 'Se analiza según proyectos o iniciativas específicas.', score: 3 }
    ]
  },
  {
    code: 'q26',
    dimension: 'execution',
    text: 'Cuando se recopila información de clientes o usuarios, ¿cómo suele hacerse?',
    options: [
      { key: 'a', text: 'A través de conversaciones con equipos comerciales.', score: 2 },
      { key: 'b', text: 'Mediante herramientas o plataformas digitales.', score: 4 },
      { key: 'c', text: 'A partir de iniciativas puntuales de investigación.', score: 3 },
      { key: 'd', text: 'Combinando distintas fuentes de información.', score: 4 }
    ]
  },
  {
    code: 'q27',
    dimension: 'execution',
    text: 'Cuando la empresa decide lanzar nuevas acciones o campañas, ¿qué suele influir más?',
    options: [
      { key: 'a', text: 'Resultados recientes del negocio.', score: 2 },
      { key: 'b', text: 'Información disponible del mercado.', score: 4 },
      { key: 'c', text: 'Experiencia del equipo.', score: 1 },
      { key: 'd', text: 'Conversaciones entre distintas áreas.', score: 3 }
    ]
  },
  {
    code: 'q28',
    dimension: 'execution',
    text: 'Pensando en el funcionamiento general del marketing en la empresa, ¿cómo describirías su ritmo de cambio?',
    options: [
      { key: 'a', text: 'Se ajusta cuando aparecen nuevas necesidades.', score: 2 },
      { key: 'b', text: 'Se introducen cambios gradualmente en el tiempo.', score: 3 },
      { key: 'c', text: 'Se prueban iniciativas nuevas en algunos momentos.', score: 4 },
      { key: 'd', text: 'Se revisan acciones según el contexto del negocio.', score: 2 }
    ]
  }
];

export const dimensionOrder: DimensionKey[] = ['culture', 'strategy', 'data', 'technology', 'execution'];
