// Alp — Anonim ihbar formu doğrulama kuralları (Zod).
// Sınırlar backend'deki createReportSchema (kalkan-backend: api/src/modules/reports/reports.service.ts)
// ile birebir aynıdır. Backend strictObject kullandığı için yalnızca bilinen alanlar gönderilir.
import { z } from 'zod';

export const REPORT_CATEGORIES = [
  {
    value: 'fake_sms',
    label: 'Sahte SMS',
    hint: 'Kargo, banka, e-Devlet gibi kurumları taklit eden mesajlar',
  },
  {
    value: 'phishing_link',
    label: 'Oltalama (phishing) linki',
    hint: 'Şifre veya kart bilgisi isteyen sahte siteler',
  },
  {
    value: 'fraud_iban',
    label: 'IBAN dolandırıcılığı',
    hint: 'Sahte satış, kapora veya dekont ile para isteme',
  },
  {
    value: 'malware',
    label: 'Zararlı dosya / uygulama',
    hint: 'APK, ek dosya veya sahte uygulama',
  },
  { value: 'other', label: 'Diğer', hint: 'Yukarıdakilere uymayan dolandırıcılık girişimi' },
];

export const REPORT_LIMITS = {
  titleMin: 3,
  titleMax: 150,
  descriptionMin: 10,
  descriptionMax: 3000,
  targetValueMax: 500,
};

const categoryValues = REPORT_CATEGORIES.map((category) => category.value);

export const reportFormSchema = z.object({
  category: z.enum(categoryValues, { error: 'Lütfen bir ihbar türü seç.' }),
  title: z
    .string()
    .trim()
    .min(REPORT_LIMITS.titleMin, `Başlık en az ${REPORT_LIMITS.titleMin} karakter olmalı.`)
    .max(REPORT_LIMITS.titleMax, `Başlık en fazla ${REPORT_LIMITS.titleMax} karakter olabilir.`),
  description: z
    .string()
    .trim()
    .min(
      REPORT_LIMITS.descriptionMin,
      `Açıklama en az ${REPORT_LIMITS.descriptionMin} karakter olmalı.`,
    )
    .max(
      REPORT_LIMITS.descriptionMax,
      `Açıklama en fazla ${REPORT_LIMITS.descriptionMax} karakter olabilir.`,
    ),
  targetValue: z
    .string()
    .trim()
    .max(
      REPORT_LIMITS.targetValueMax,
      `Bu alan en fazla ${REPORT_LIMITS.targetValueMax} karakter olabilir.`,
    ),
  // KVKK onayı yalnızca formda zorunludur; API'ye gönderilmez.
  consent: z.literal(true, { error: 'Devam etmek için aydınlatma metnini onaylamalısın.' }),
});

export const reportFormDefaults = {
  category: '',
  title: '',
  description: '',
  targetValue: '',
  consent: false,
};

/** Form değerlerini backend'in kabul ettiği gövdeye çevirir (boş alanlar ve onay kutusu atılır). */
export function toReportPayload(values) {
  const payload = {
    category: values.category,
    title: values.title.trim(),
    description: values.description.trim(),
  };
  const targetValue = values.targetValue?.trim();
  if (targetValue) payload.targetValue = targetValue;
  return payload;
}

/**
 * Metinde kart numarası veya 6 haneli doğrulama kodu gibi görünen bir şey var mı?
 * Kalkan bu bilgileri asla istemez; kullanıcı yazdıysa gönderimden önce uyarılır.
 * (Telefon ve IBAN backend'de otomatik maskelenir.)
 */
export function findSensitiveWarnings(text) {
  const warnings = [];
  if (!text) return warnings;
  const digitsOnly = text.replace(/[\s-]/g, '');
  if (/(?<!\d)\d{16}(?!\d)/.test(digitsOnly) && !/TR\d{24}/i.test(digitsOnly)) {
    warnings.push('Metinde kart numarasına benzeyen bir sayı var. Kart bilgilerini paylaşma.');
  }
  if (/(?:kod|şifre|sifre|parola|otp)\D{0,15}\b\d{4,8}\b/i.test(text)) {
    warnings.push(
      'Metinde doğrulama kodu veya şifre olabilir. Bu bilgileri hiçbir yerle paylaşma.',
    );
  }
  return warnings;
}

export function categoryLabel(value) {
  return REPORT_CATEGORIES.find((category) => category.value === value)?.label ?? 'Diğer';
}
