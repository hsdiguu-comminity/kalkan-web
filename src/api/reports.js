// Alp — İhbar API çağrıları. Sözleşme: kalkan-backend POST /reports (201 → ReportItem).
// Meryem'in ortak API istemcisi (src/api/client.js) eklendiğinde istekler ona taşınabilir.

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

const ERROR_MESSAGES = {
  INVALID_PAYLOAD: 'Formdaki bilgiler geçersiz görünüyor. Lütfen alanları kontrol et.',
  UNAUTHENTICATED: 'İhbar göndermek için giriş yapman gerekiyor.',
  FORBIDDEN: 'Bu işlem için yetkin yok.',
  RATE_LIMITED: 'Çok sık ihbar gönderdin. Lütfen biraz sonra tekrar dene.',
  SERVICE_UNAVAILABLE: 'İhbar servisine şu anda ulaşılamıyor. Lütfen biraz sonra tekrar dene.',
  NETWORK_ERROR: 'Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.',
  INTERNAL_ERROR: 'Beklenmeyen bir hata oluştu. Lütfen tekrar dene.',
};

export class ReportApiError extends Error {
  constructor(code, status, message) {
    super(message ?? ERROR_MESSAGES[code] ?? ERROR_MESSAGES.INTERNAL_ERROR);
    this.name = 'ReportApiError';
    this.code = code;
    this.status = status;
  }
}

function codeFromStatus(status) {
  if (status === 400) return 'INVALID_PAYLOAD';
  if (status === 401) return 'UNAUTHENTICATED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 429) return 'RATE_LIMITED';
  if (status === 503) return 'SERVICE_UNAVAILABLE';
  return 'INTERNAL_ERROR';
}

/**
 * Yeni ihbar oluşturur.
 * @param {{category: string, title: string, description: string, targetValue?: string}} payload
 * @param {{token?: string | null, signal?: AbortSignal, fetchImpl?: typeof fetch}} [options]
 *   token: Medine'nin oturum deposundaki erişim anahtarı (giriş yapılmışsa).
 */
export async function createReport(payload, options = {}) {
  const { token, signal, fetchImpl = fetch } = options;
  const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetchImpl(`${API_BASE_URL}/reports`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      credentials: 'include',
      signal,
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new ReportApiError('NETWORK_ERROR', 0);
  }

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    // Backend'in teknik mesajı yerine sabit Türkçe mesaj gösterilir.
    const code =
      body?.error?.code in ERROR_MESSAGES ? body.error.code : codeFromStatus(response.status);
    throw new ReportApiError(code, response.status);
  }

  if (!body || typeof body.id !== 'string') {
    throw new ReportApiError('INTERNAL_ERROR', response.status);
  }
  return body;
}
