'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions, dimensionLabels, dimensionOrder } from '@/lib/questions';
import { buildDiagnosis, getAdvertiserType, scoreAssessment } from '@/lib/scoring';
import { submitAssessment } from '@/lib/api';
import type { AnswersMap, BenchmarkSnapshot, DimensionScoresMap } from '@/lib/types';
import { ResultView } from '@/components/ResultView';

const dimensionQuestions = dimensionOrder.map((dimension) => ({
  dimension,
  label: dimensionLabels[dimension],
  items: questions.filter((question) => question.dimension === dimension)
}));

type LocalResult = {
  overallScore: number;
  advertiserType: string;
  dimensionScores: DimensionScoresMap;
  benchmarkSnapshot?: BenchmarkSnapshot;
  resultToken?: string;
};

export default function DiagnosticoPage() {
  const router = useRouter();
  const [companyName, setCompanyName] = useState('');
  const [respondentName, setRespondentName] = useState('');
  const [email, setEmail] = useState('');
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [localResult, setLocalResult] = useState<LocalResult | null>(null);

  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / questions.length) * 100);

  const canSubmit = useMemo(() => {
    return Boolean(companyName.trim() && respondentName.trim() && answeredCount === questions.length);
  }, [companyName, respondentName, answeredCount]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!canSubmit) {
      setError(`Completá los datos básicos y las ${questions.length} preguntas antes de enviar.`);
      return;
    }

    try {
      setLoading(true);

      const startedAt = Number(sessionStorage.getItem('adlens_started_at') || Date.now());
      const completionSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));

      const response = await submitAssessment({
        company_name: companyName.trim(),
        respondent_name: respondentName.trim(),
        email: email.trim(),
        completion_seconds: completionSeconds,
        source: 'adlens-web',
        consent: true,
        answers
      });

      if (
        !response.ok ||
        response.overall_score == null ||
        !response.advertiser_type ||
        !response.dimension_scores
      ) {
        throw new Error(response.error || 'No se pudo enviar el diagnóstico.');
      }

      sessionStorage.removeItem('adlens_started_at');

      const nextResult: LocalResult = {
        overallScore: response.overall_score,
        advertiserType: response.advertiser_type,
        dimensionScores: response.dimension_scores as DimensionScoresMap,
        benchmarkSnapshot: response.benchmark_snapshot,
        resultToken: response.result_token
      };

      setLocalResult(nextResult);

      if (response.result_token) {
        router.replace(`/resultado/${encodeURIComponent(response.result_token)}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!sessionStorage.getItem('adlens_started_at')) {
      sessionStorage.setItem('adlens_started_at', String(Date.now()));
    }
  }, []);

  if (localResult) {
    return (
      <ResultView
        companyName={companyName}
        respondentName={respondentName}
        overallScore={localResult.overallScore}
        advertiserType={localResult.advertiserType}
        dimensionScores={localResult.dimensionScores}
        benchmarkSnapshot={localResult.benchmarkSnapshot}
      />
    );
  }

  const quickPreview = scoreAssessment(answers);
  const previewType = answeredCount ? getAdvertiserType(quickPreview.overallScore) : null;
  const previewDiagnosis = answeredCount ? buildDiagnosis(quickPreview.overallScore, quickPreview.dimensionScores) : null;

  return (
    <main className="container formPage">
      <section className="heroCard compactHero">
        <span className="eyebrow">Diagnóstico Adlens</span>
        <h1>Completá el diagnóstico</h1>
        <p>
          No hay respuestas correctas o incorrectas. Este diagnóstico busca reflejar cómo funciona hoy la empresa en la práctica cotidiana, no su situación ideal.
        </p>
        <div className="progressWrap">
          <div className="progressBar" style={{ width: `${progress}%` }} />
        </div>
        <p className="mutedSmall">Progreso: {answeredCount} de {questions.length} preguntas</p>
      </section>

      <form onSubmit={handleSubmit} className="formLayout">
        <section className="panel">
          <h2>Datos básicos</h2>
          <div className="fieldGrid">
            <label>
              <span>Nombre de la empresa</span>
              <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
            </label>
            <label>
              <span>Nombre del encuestado</span>
              <input value={respondentName} onChange={(e) => setRespondentName(e.target.value)} required />
            </label>
            <label>
              <span>Email (opcional)</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
          </div>
        </section>

        {dimensionQuestions.map((group) => (
          <section key={group.dimension} className="panel">
            <h2>{group.label}</h2>
            <div className="questionList">
              {group.items.map((question) => (
                <article key={question.code} className="questionCard">
                  <p className="questionTitle">{question.text}</p>
                  <div className="optionList">
                    {question.options.map((option) => {
                      const checked = answers[question.code] === option.key;
                      return (
                        <label key={option.key} className={`optionCard ${checked ? 'checked' : ''}`}>
                          <input
                            type="radio"
                            name={question.code}
                            value={option.key}
                            checked={checked}
                            onChange={() =>
                              setAnswers((current) => ({
                                ...current,
                                [question.code]: option.key
                              }))
                            }
                          />
                          <span>{option.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="panel stickySummary">
          <h2>Resumen previo</h2>
          <p className="mutedSmall">Esto es solo una referencia provisional antes de enviar.</p>
          <div className="scoreGrid">
            <div className="scoreCard">
              <span className="scoreLabel">Preguntas respondidas</span>
              <strong>{answeredCount} / {questions.length}</strong>
            </div>
            <div className="scoreCard">
              <span className="scoreLabel">Score estimado</span>
              <strong>{answeredCount ? quickPreview.overallScore : '—'} / 4</strong>
            </div>
            <div className="scoreCard">
              <span className="scoreLabel">Tipo estimado</span>
              <strong>{previewType || '—'}</strong>
            </div>
          </div>
          {previewDiagnosis ? <p>{previewDiagnosis}</p> : null}
          {error ? <p className="errorText">{error}</p> : null}
          <button type="submit" className="primaryButton" disabled={!canSubmit || loading}>
            {loading ? 'Enviando...' : 'Ver mi diagnóstico'}
          </button>
        </section>
      </form>
    </main>
  );
}
