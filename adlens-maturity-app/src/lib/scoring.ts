import { dimensionOrder, questions, type DimensionKey } from './questions';
import type { AnswersMap, BenchmarkSnapshot, DimensionScoresMap } from './types';

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function scoreAssessment(answers: AnswersMap) {
  const buckets: Record<DimensionKey, { sum: number; count: number }> = {
    culture: { sum: 0, count: 0 },
    strategy: { sum: 0, count: 0 },
    data: { sum: 0, count: 0 },
    technology: { sum: 0, count: 0 },
    execution: { sum: 0, count: 0 }
  };

  let totalSum = 0;
  let totalCount = 0;

  for (const question of questions) {
    const selectedKey = answers[question.code];
    const selectedOption = question.options.find((option) => option.key === selectedKey);
    if (!selectedOption) {
      continue;
    }

    buckets[question.dimension].sum += selectedOption.score;
    buckets[question.dimension].count += 1;
    totalSum += selectedOption.score;
    totalCount += 1;
  }

  const dimensionScores = {} as DimensionScoresMap;

  for (const dimension of dimensionOrder) {
    const bucket = buckets[dimension];
    dimensionScores[dimension] = {
      sum: bucket.sum,
      count: bucket.count,
      avg: bucket.count ? round2(bucket.sum / bucket.count) : 0
    };
  }

  const overallScore = totalCount ? round2(totalSum / totalCount) : 0;

  return {
    overallScore,
    dimensionScores
  };
}

export function getAdvertiserType(overallScore: number): string {
  if (overallScore <= 1.8) return 'Emergente';
  if (overallScore <= 2.4) return 'Cauteloso';
  if (overallScore <= 3.0) return 'En transición';
  if (overallScore <= 3.5) return 'Estructurado';
  return 'Estratégico';
}

const dimensionNarratives: Record<DimensionKey, { low: string; high: string }> = {
  culture: {
    low: 'Las decisiones de marketing todavía dependen mucho de urgencias, validaciones puntuales o conversaciones fragmentadas entre áreas.',
    high: 'Marketing muestra una integración más clara con otras áreas y una lógica de decisión más consistente para impulsar iniciativas relevantes.'
  },
  strategy: {
    low: 'La planificación parece concentrarse más en necesidades inmediatas que en una lectura sostenida del negocio, la categoría o la marca.',
    high: 'La empresa muestra señales de planificación más consistente, con una mirada que conecta marketing con prioridades del negocio y posicionamiento.'
  },
  data: {
    low: 'La información todavía funciona más como apoyo ocasional que como insumo constante para decidir, ajustar y aprender.',
    high: 'Hay señales de una práctica más sistemática de medición y uso de información para entender resultados y orientar decisiones.'
  },
  technology: {
    low: 'Las herramientas aún parecen dispersas o poco integradas, lo que limita visibilidad, coordinación y aprovechamiento de la información.',
    high: 'La empresa muestra una base más ordenada de herramientas y coordinación entre canales, con mayor capacidad para sostener procesos.'
  },
  execution: {
    low: 'La ejecución todavía depende bastante de prácticas tácticas y de ajustes caso por caso.',
    high: 'La operación de campañas muestra mayor capacidad de ajuste, segmentación y articulación entre creatividad, canales y aprendizaje.'
  }
};

const typeDescriptions: Record<string, string> = {
  Emergente: 'Tu empresa todavía opera con un marketing más intuitivo que estructurado. Hay base para crecer, pero conviene ordenar primero procesos simples y repetibles.',
  Cauteloso: 'Tu empresa ya cuenta con algunas prácticas instaladas, aunque todavía conviven con decisiones reactivas y herramientas parciales.',
  'En transición': 'Tu empresa combina elementos de estructura con oportunidades claras de profesionalización. Hay señales de evolución, pero todavía no se sostienen igual en todas las dimensiones.',
  Estructurado: 'Tu empresa muestra una forma de trabajo bastante consistente y con mayor capacidad para integrar decisiones, herramientas y ejecución.',
  Estratégico: 'Tu empresa muestra un nivel alto de madurez relativa, con más señales de coordinación, lectura de mercado y capacidad para traducir marketing en decisiones consistentes.'
};

export function buildDiagnosis(overallScore: number, dimensionScores: DimensionScoresMap): string {
  const advertiserType = getAdvertiserType(overallScore);
  const sorted = [...dimensionOrder].sort(
    (a, b) => dimensionScores[b].avg - dimensionScores[a].avg
  );
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  return `${typeDescriptions[advertiserType]} ${dimensionNarratives[strongest].high} ${dimensionNarratives[weakest].low}`;
}

export function getPriorityCards(dimensionScores: DimensionScoresMap) {
  const sorted = [...dimensionOrder].sort(
    (a, b) => dimensionScores[a].avg - dimensionScores[b].avg
  );

  const priorities = sorted.slice(0, 3);

  return priorities.map((dimension) => {
    switch (dimension) {
      case 'culture':
        return {
          dimension,
          title: 'Alinear decisiones y criterios de marketing',
          body: 'Conviene ordenar cómo participan marketing, dirección y otras áreas al momento de priorizar iniciativas, presupuestos y cambios relevantes.'
        };
      case 'strategy':
        return {
          dimension,
          title: 'Fortalecer la lógica de planificación',
          body: 'El siguiente paso es pasar de decisiones guiadas por necesidad inmediata a una rutina más clara de revisión de objetivos, marca y competencia.'
        };
      case 'data':
        return {
          dimension,
          title: 'Convertir información en hábito de gestión',
          body: 'La oportunidad está en instalar una práctica más constante de seguimiento, lectura de resultados y uso de aprendizajes para campañas futuras.'
        };
      case 'technology':
        return {
          dimension,
          title: 'Ordenar herramientas y fuentes de información',
          body: 'Unificar criterios, fuentes y plataformas puede mejorar mucho la visibilidad del cliente, la coordinación entre canales y la capacidad de análisis.'
        };
      case 'execution':
        return {
          dimension,
          title: 'Hacer más consistente la ejecución',
          body: 'Vale la pena reforzar cómo se segmenta, ajusta y articula la presencia de marca entre creatividad, canales y momentos de decisión.'
        };
    }
  });
}

function toValidNumber(value: number | string | undefined): number | null {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function normalizeBenchmark(snapshot?: BenchmarkSnapshot) {
  return {
    overall: toValidNumber(snapshot?.overall_avg),
    culture: toValidNumber(snapshot?.culture_avg),
    strategy: toValidNumber(snapshot?.strategy_avg),
    data: toValidNumber(snapshot?.data_avg),
    technology: toValidNumber(snapshot?.technology_avg),
    execution: toValidNumber(snapshot?.execution_avg),
    count: Number(snapshot?.valid_response_count || 0)
  };
}

export function buildComparisonText(
  overallScore: number,
  benchmarkSnapshot?: BenchmarkSnapshot
): string {
  const benchmark = normalizeBenchmark(benchmarkSnapshot);
  if (!benchmark.count || benchmark.overall == null) {
    return 'Todavía no hay suficiente base comparativa para mostrar un benchmark consolidado.';
  }

  const delta = round2(overallScore - benchmark.overall);

  if (delta > 0.2) {
    return `Tu resultado general está ${delta} puntos por encima del promedio actual de empresas participantes.`;
  }

  if (delta < -0.2) {
    return `Tu resultado general está ${Math.abs(delta)} puntos por debajo del promedio actual de empresas participantes.`;
  }

  return 'Tu resultado general está en línea con el promedio actual de empresas participantes.';
}
