import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="container">
      <section className="heroCard homeHero">
        <span className="eyebrow">Adlens</span>
        <h1>Diagnóstico de Madurez de Marketing</h1>
        <p>
          En pocos minutos obtené una lectura inicial sobre cómo funciona hoy el marketing en tu empresa,
          qué tipo de anunciante representa y cómo se compara con el promedio de empresas participantes.
        </p>
        <ul className="bulletList">
          <li>28 preguntas en 5 dimensiones</li>
          <li>Resultado inmediato con radar y prioridades</li>
          <li>Comparación contra benchmark acumulado</li>
        </ul>
        <div className="ctaRow">
          <Link href="/diagnostico" className="primaryButton">
            Comenzar diagnóstico
          </Link>
          <a className="secondaryButton" href="mailto:info@lupe.com.py?subject=Quiero%20conocer%20Adlens">
            Conocer más
          </a>
        </div>
      </section>
    </main>
  );
}
