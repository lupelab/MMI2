'use client';

import Link from 'next/link';
import { RadarChart } from './RadarChart';
import { dimensionLabels, dimensionOrder } from '@/lib/questions';
import {
  buildComparisonText,
  buildDiagnosis,
  getPriorityCards,
  normalizeBenchmark,
  round2
} from '@/lib/scoring';
import type { BenchmarkSnapshot, DimensionScoresMap } from '@/lib/types';

function ContactButtons() {
  return (
    <div className="ctaRow">
      <a className="primaryButton" href="mailto:info@lupe.com.py?subject=Quiero%20conocer%20m%C3%A1s%20sobre%20mi%20diagn%C3%B3stico%20Adlens">
        Quiero una devolución ejecutiva
      </a>
      <a className="secondaryButton" href="mailto:info@lupe.com.py?subject=Quiero%20conocer%20Adlens">
        Quiero conocer Adlens
      </a>
    </div>
  );
}

type Props = {
  companyName: string;
  respondentName: string;
  overallScore: number;
  advertiserType: string;
  dimensionScores: DimensionScoresMap;
  benchmarkSnapshot?: BenchmarkSnapshot;
};

export function ResultView({
  companyName,
  respondentName,
  overallScore,
  advertiserType,
  dimensionScores,
  benchmarkSnapshot
}: Props) {
  const benchmark = normalizeBenchmark(benchmarkSnapshot);
  const diagnosis = buildDiagnosis(overallScore, dimensionScores);
  const priorities = getPriorityCards(dimensionScores);
  const comparisonText = buildComparisonText(overallScore, benchmarkSnapshot);

  const labels = dimensionOrder.map((dimension) => dimensionLabels[dimension]);
  const values = dimensionOrder.map((dimension) => dimensionScores[dimension].avg);
  const rawBenchmarkValues = dimensionOrder.map((dimension) => benchmark[dimension]);
  const benchmarkValues = rawBenchmarkValues.every(
    (value): value is number => typeof value === 'number' && Number.isFinite(value)
  )
    ? rawBenchmarkValues
    : undefined;

  return (
    <main className="container resultsPage">
      <section className="heroCard">
        <span className="eyebrow">Diagnóstico Adlens</span>
        <h1>{companyName}</h1>
        <p>
          Respondido por <strong>{respondentName}</strong>
        </p>
        <div className="scoreGrid">
          <div className="scoreCard">
            <span className="scoreLabel">Score general</span>
            <strong>{round2(overallScore)} / 4</strong>
          </div>
          <div className="scoreCard">
            <span className="scoreLabel">Tipo de anunciante</span>
            <strong>{advertiserType}</strong>
          </div>
          <div className="scoreCard">
            <span className="scoreLabel">Empresas en benchmark</span>
            <strong>{benchmark.count || '—'}</strong>
          </div>
        </div>
        <ContactButtons />
      </section>

      <section className="panel">
        <h2>Lectura general</h2>
        <p>{diagnosis}</p>
        <p>{comparisonText}</p>
      </section>

      <section className="panel">
        <h2>Radar de madurez</h2>
        <RadarChart labels={labels} values={values} benchmark={benchmarkValues} />
      </section>

      <section className="panel">
        <h2>Comparación por dimensión</h2>
        <div className="dimensionList">
          {dimensionOrder.map((dimension) => {
            const current = dimensionScores[dimension].avg;
            const average = benchmark[dimension];
            const hasAverage = Number.isFinite(average);
            const delta = hasAverage ? round2(current - average) : null;

            return (
              <div key={dimension} className="dimensionRow">
                <div>
                  <strong>{dimensionLabels[dimension]}</strong>
                  <div className="mutedSmall">Tu empresa: {current} / 4</div>
                </div>
                <div className="dimensionMeta">
                  <span>Promedio: {hasAverage ? average : '—'}</span>
                  <span>
                    Delta: {delta === null ? '—' : delta > 0 ? `+${delta}` : delta}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel">
        <h2>Prioridades sugeridas</h2>
        <div className="priorityGrid">
          {priorities.map((item) => (
            <article key={item.dimension} className="priorityCard">
              <span className="eyebrow">{dimensionLabels[item.dimension]}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Próximo paso sugerido</h2>
        <p>
          Este resultado ofrece una lectura inicial. Si querés profundizarlo con benchmark,
          lectura ejecutiva y recomendaciones priorizadas para tu empresa, escribinos a{' '}
          <a href="mailto:info@lupe.com.py">info@lupe.com.py</a>.
        </p>
        <ContactButtons />
        <div className="backLink">
          <Link href="/">Volver al inicio</Link>
        </div>
      </section>
    </main>
  );
}
