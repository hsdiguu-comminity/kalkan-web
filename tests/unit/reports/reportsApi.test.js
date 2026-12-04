import { createReport, ReportApiError } from '../../../src/api/reports.js';

function jsonResponse(status, body) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

const payload = { category: 'fake_sms', title: 'Başlık', description: 'Açıklama metni' };

describe('createReport', () => {
  it('POST /reports gönderir ve token varsa Bearer ekler', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse(201, { id: 'r1', status: 'pending' }));

    await expect(createReport(payload, { token: 'abc', fetchImpl })).resolves.toEqual({
      id: 'r1',
      status: 'pending',
    });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toMatch(/\/reports$/);
    expect(init.method).toBe('POST');
    expect(init.headers.Authorization).toBe('Bearer abc');
    expect(JSON.parse(init.body)).toEqual(payload);
  });

  it('token yoksa Authorization başlığı eklemez', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse(201, { id: 'r1' }));
    await createReport(payload, { fetchImpl });
    expect(fetchImpl.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });

  it('backend hata kodunu Türkçe mesaja çevirir, teknik mesajı göstermez', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(
        jsonResponse(401, { error: { code: 'UNAUTHENTICATED', message: 'stack trace...' } }),
      );
    const error = await createReport(payload, { fetchImpl }).catch((e) => e);
    expect(error).toBeInstanceOf(ReportApiError);
    expect(error.code).toBe('UNAUTHENTICATED');
    expect(error.message).toBe('İhbar göndermek için giriş yapman gerekiyor.');
  });

  it('gövdesiz 429 yanıtını durum kodundan anlar', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => {
        throw new Error('not json');
      },
    });
    await expect(createReport(payload, { fetchImpl })).rejects.toMatchObject({
      code: 'RATE_LIMITED',
    });
  });

  it('ağ hatasını NETWORK_ERROR olarak bildirir', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(createReport(payload, { fetchImpl })).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
    });
  });
});
