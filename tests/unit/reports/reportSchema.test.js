import {
  findSensitiveWarnings,
  reportFormSchema,
  toReportPayload,
} from '../../../src/lib/validation/reportSchema.js';

const valid = {
  category: 'fake_sms',
  title: 'Sahte kargo SMS',
  description: 'Kargonuz bekliyor diye link gönderdiler.',
  targetValue: '',
  consent: true,
};

describe('reportFormSchema', () => {
  it('geçerli formu kabul eder', () => {
    expect(reportFormSchema.safeParse(valid).success).toBe(true);
  });

  it('kategori, kısa açıklama ve onay eksikliğini Türkçe mesajla reddeder', () => {
    const result = reportFormSchema.safeParse({
      ...valid,
      category: '',
      description: 'kısa',
      consent: false,
    });
    expect(result.success).toBe(false);
    const messages = result.error.issues.map((issue) => issue.message);
    expect(messages).toContain('Lütfen bir ihbar türü seç.');
    expect(messages).toContain('Açıklama en az 10 karakter olmalı.');
    expect(messages).toContain('Devam etmek için aydınlatma metnini onaylamalısın.');
  });

  it('yalnızca boşluktan oluşan başlığı kabul etmez', () => {
    expect(reportFormSchema.safeParse({ ...valid, title: '     ' }).success).toBe(false);
  });
});

describe('toReportPayload', () => {
  it('onay kutusunu ve boş hedefi göndermez, metni kırpar', () => {
    expect(toReportPayload({ ...valid, title: '  Başlık  ' })).toEqual({
      category: 'fake_sms',
      title: 'Başlık',
      description: valid.description,
    });
  });

  it('dolu hedefi ekler', () => {
    expect(toReportPayload({ ...valid, targetValue: ' kargo.xyz ' }).targetValue).toBe('kargo.xyz');
  });
});

describe('findSensitiveWarnings', () => {
  it('kart numarasını ve doğrulama kodunu fark eder', () => {
    expect(findSensitiveWarnings('Kartım 4543 1234 5678 9012')).toHaveLength(1);
    expect(findSensitiveWarnings('Bana gelen kod 482913 idi')).toHaveLength(1);
  });

  it('IBAN ve normal metin için uyarı vermez', () => {
    expect(findSensitiveWarnings('TR33 0006 1005 1978 6457 8413 26 hesabına')).toEqual([]);
    expect(findSensitiveWarnings('Kargo linki geldi')).toEqual([]);
  });
});
