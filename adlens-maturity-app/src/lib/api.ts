import type { ResultRow, SubmitPayload, SubmitResponse } from './types';

type FetchResultResponse = {
  ok: boolean;
  result?: ResultRow;
  error?: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_GSCRIPT_URL;

async function parseJsonResponse<T>(response: Response): Promise<T> {
  const rawText = await response.text();

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  try {
    return JSON.parse(rawText) as T;
  } catch {
    throw new Error('La API devolvió una respuesta inválida.');
  }
}

export async function submitAssessment(payload: SubmitPayload): Promise<SubmitResponse> {
  if (!BASE_URL) {
    throw new Error('Falta NEXT_PUBLIC_GSCRIPT_URL');
  }

  const response = await fetch(`${BASE_URL}?action=submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return parseJsonResponse<SubmitResponse>(response);
}

export async function fetchResult(token: string): Promise<FetchResultResponse> {
  if (!BASE_URL) {
    throw new Error('Falta NEXT_PUBLIC_GSCRIPT_URL');
  }

  const response = await fetch(
    `${BASE_URL}?action=result&token=${encodeURIComponent(token)}`,
    {
      cache: 'no-store'
    }
  );

  return parseJsonResponse<FetchResultResponse>(response);
}
