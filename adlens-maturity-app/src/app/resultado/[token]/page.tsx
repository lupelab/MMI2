import { ResultView } from '@/components/ResultView';
import { fetchResult } from '@/lib/api';
import type { BenchmarkSnapshot, DimensionScoresMap, ResultRow } from '@/lib/types';

function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

function emptyDimensionScores(): DimensionScoresMap {
  return {
    culture: { sum: 0, count: 0, avg: 0 },
    strategy: { sum: 0, count: 0, avg: 0 },
    data: { sum: 0, count: 0, avg: 0 },
    technology: { sum: 0, count: 0, avg: 0 },
    execution: { sum: 0, count: 0, avg: 0 }
  };
}

export default async function ResultadoPage({ params }: { params: { token: string } }) {
  try {
    const payload = await fetchResult(params.token);

    if (!payload.ok || !payload.result) {
      return (
        <main className="container">
          <section className="heroCard">
            <span className="eyebrow">Diagnóstico Adlens</span>
            <h1>Este resultado ya no está disponible</h1>
            <p>
              El resultado asociado a este link ya fue visualizado o no existe. Para solicitar una devolución ampliada,
              escribinos a <a href="mailto:info@lupe.com.py">info@lupe.com.py</a>.
            </p>
          </section>
        </main>
      );
    }

    const result = payload.result as ResultRow;

    return (
      <ResultView
        companyName={String(result.company_name || '')}
        respondentName={String(result.respondent_name || '')}
        overallScore={Number(result.overall_score || 0)}
        advertiserType={String(result.advertiser_type || '')}
        dimensionScores={safeJsonParse<DimensionScoresMap>(String(result.dimension_scores_json || '{}'), emptyDimensionScores())}
        benchmarkSnapshot={safeJsonParse<BenchmarkSnapshot>(String(result.benchmark_snapshot_json || '{}'), {
          valid_response_count: 0,
          overall_avg: 0,
          culture_avg: 0,
          strategy_avg: 0,
          data_avg: 0,
          technology_avg: 0,
          execution_avg: 0
        })}
      />
    );
  } catch {
    return (
      <main className="container">
        <section className="heroCard">
          <span className="eyebrow">Diagnóstico Adlens</span>
          <h1>No pudimos cargar este resultado</h1>
          <p>
            Hubo un problema al consultar el diagnóstico. Revisá la configuración de la API o escribinos a{' '}
            <a href="mailto:info@lupe.com.py">info@lupe.com.py</a>.
          </p>
        </section>
      </main>
    );
  }
}
