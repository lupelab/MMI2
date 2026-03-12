# Adlens Maturity App

MVP en Next.js para el Diagnóstico de Madurez de Marketing de Adlens.

## Qué incluye

- 28 preguntas en 5 dimensiones
- scoring automático por dimensión y score general
- tipología de anunciante
- radar chart de resultados
- comparación contra benchmark acumulado
- prioridades sugeridas
- integración con Google Apps Script + Google Sheets
- resultado directo al enviar y ruta de resultado por token

## Variables necesarias

Crear un archivo `.env.local` con:

```bash
NEXT_PUBLIC_GSCRIPT_URL=https://script.google.com/macros/s/AKfycbz9zkX3L0XAA0RX8Bch_pOp6bXt4PHb1vhrRLDg3ayaFeT0lKfGRZBWScwGi7g6SnTi/exec
```

## Instalación

```bash
npm install
npm run dev
```

## Flujo

- `/` landing simple
- `/diagnostico` formulario completo
- `/resultado/[token]` resultado por token

## Notas

- La página de diagnóstico muestra el resultado inmediato usando la respuesta de `submit`.
- La ruta `/resultado/[token]` consulta Apps Script con `action=result`.
- Si tu Apps Script bloquea el resultado luego de la primera apertura, esta ruta mostrará el estado de “resultado no disponible”.

## Estructura principal

- `src/lib/questions.ts`: banco de 28 preguntas y scoring por opción
- `src/lib/scoring.ts`: cálculo de score, tipología, diagnóstico y prioridades
- `src/lib/api.ts`: conexión con Apps Script
- `src/components/ResultView.tsx`: pantalla de resultados

