// Alp — Anonim ihbar formu (React Hook Form + Zod).
// Önerilen yollar (Medine'nin AppRouter.jsx dosyasına eklenecek):
//   /ihbar            → ReportFormPage
//   /ihbar/gonderildi → ReportSuccessPage
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { createReport, ReportApiError } from '../../api/reports';
import {
  REPORT_CATEGORIES,
  REPORT_LIMITS,
  findSensitiveWarnings,
  reportFormDefaults,
  reportFormSchema,
  toReportPayload,
} from '../../lib/validation/reportSchema';

export const REPORT_FORM_PATH = '/ihbar';
export const REPORT_SUCCESS_PATH = '/ihbar/gonderildi';

const inputClass =
  'w-full rounded-xl border border-[#DCE3E0] bg-white px-4 py-3 text-[15px] text-[#13212E] ' +
  'placeholder:text-[#8A96A3] focus:border-[#1F6F5C] focus:outline-none focus:ring-2 ' +
  'focus:ring-[#1F6F5C]/30 aria-[invalid=true]:border-[#D64545]';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-[13px] text-[#D64545]">
      {message}
    </p>
  );
}

function CharCount({ value, max }) {
  const length = value?.length ?? 0;
  return (
    <span className={`text-[12px] ${length > max ? 'text-[#D64545]' : 'text-[#52606D]'}`}>
      {length}/{max}
    </span>
  );
}

/**
 * @param {{ getToken?: () => string | null, submitReport?: typeof createReport }} props
 *   getToken: Medine'nin oturum deposundan erişim anahtarını döndürür (giriş yapılmışsa).
 *   submitReport: testlerde sahte API vermek için.
 */
export default function ReportFormPage({ getToken = () => null, submitReport = createReport }) {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reportFormSchema),
    defaultValues: reportFormDefaults,
    mode: 'onTouched',
  });

  const [title, description, targetValue, category] = useWatch({
    control,
    name: ['title', 'description', 'targetValue', 'category'],
  });
  const sensitiveWarnings = findSensitiveWarnings(`${title} ${description} ${targetValue}`);
  const selectedCategory = REPORT_CATEGORIES.find((item) => item.value === category);

  async function onSubmit(values) {
    setServerError(null);
    try {
      const report = await submitReport(toReportPayload(values), { token: getToken() });
      navigate(REPORT_SUCCESS_PATH, {
        replace: true,
        state: { reportId: report.id, category: report.category, status: report.status },
      });
    } catch (error) {
      setServerError(
        error instanceof ReportApiError ? error : new ReportApiError('INTERNAL_ERROR', 0),
      );
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-[#13212E] sm:text-3xl">Dolandırıcılık ihbarı</h1>
        <p className="text-[15px] leading-relaxed text-[#52606D]">
          Karşılaştığın şüpheli mesajı, linki veya IBAN'ı bildir. İhbarın anonim olarak
          istatistiklere ve erken uyarı sistemine katkı sağlar; kimliğin herkese açık dashboard'da
          asla gösterilmez.
        </p>
      </header>

      <aside className="rounded-2xl border border-[#E0A100]/40 bg-[#FFF8E5] p-4 text-[14px] leading-relaxed text-[#13212E]">
        <strong>Şifre, kart numarası veya doğrulama kodu yazma.</strong> Kalkan bu bilgileri hiçbir
        zaman istemez. Metindeki telefon numaraları ve IBAN'lar kaydedilmeden önce otomatik olarak
        maskelenir.
      </aside>

      {serverError && (
        <div
          role="alert"
          className="rounded-2xl border border-[#D64545]/40 bg-[#FDECEC] p-4 text-[14px] text-[#13212E]"
        >
          <p>{serverError.message}</p>
          {serverError.code === 'UNAUTHENTICATED' && (
            <Link to="/giris" className="mt-2 inline-block font-semibold text-[#1F6F5C] underline">
              Giriş yap
            </Link>
          )}
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5 rounded-2xl border border-[#DCE3E0] bg-white p-5 sm:p-6"
        aria-label="İhbar formu"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="report-category" className="text-[15px] font-semibold text-[#13212E]">
            İhbar türü
          </label>
          <select
            id="report-category"
            className={inputClass}
            aria-invalid={errors.category ? 'true' : 'false'}
            aria-describedby="report-category-hint report-category-error"
            {...register('category')}
          >
            <option value="" disabled>
              Seçiniz
            </option>
            {REPORT_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <p id="report-category-hint" className="text-[13px] text-[#52606D]">
            {selectedCategory?.hint ?? 'Karşılaştığın dolandırıcılık türüne en yakın olanı seç.'}
          </p>
          <FieldError id="report-category-error" message={errors.category?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label htmlFor="report-title" className="text-[15px] font-semibold text-[#13212E]">
              Kısa başlık
            </label>
            <CharCount value={title} max={REPORT_LIMITS.titleMax} />
          </div>
          <input
            id="report-title"
            type="text"
            autoComplete="off"
            placeholder="Örn. Kargo firması adına sahte SMS"
            className={inputClass}
            aria-invalid={errors.title ? 'true' : 'false'}
            aria-describedby="report-title-error"
            {...register('title')}
          />
          <FieldError id="report-title-error" message={errors.title?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="report-description"
              className="text-[15px] font-semibold text-[#13212E]"
            >
              Ne oldu?
            </label>
            <CharCount value={description} max={REPORT_LIMITS.descriptionMax} />
          </div>
          <textarea
            id="report-description"
            rows={6}
            placeholder="Mesajın içeriğini ve nasıl karşılaştığını anlat. Kişisel bilgilerini yazmana gerek yok."
            className={`${inputClass} resize-y`}
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby="report-description-error"
            {...register('description')}
          />
          <FieldError id="report-description-error" message={errors.description?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="report-target" className="text-[15px] font-semibold text-[#13212E]">
            Şüpheli link, numara veya IBAN{' '}
            <span className="font-normal text-[#52606D]">(isteğe bağlı)</span>
          </label>
          <input
            id="report-target"
            type="text"
            autoComplete="off"
            inputMode="text"
            placeholder="Örn. kargo-takip-ptt.xyz"
            className={inputClass}
            aria-invalid={errors.targetValue ? 'true' : 'false'}
            aria-describedby="report-target-hint report-target-error"
            {...register('targetValue')}
          />
          <p id="report-target-hint" className="text-[13px] text-[#52606D]">
            Linke tıklaman gerekmez; adresi kopyalayıp yapıştırman yeterli.
          </p>
          <FieldError id="report-target-error" message={errors.targetValue?.message} />
        </div>

        {sensitiveWarnings.length > 0 && (
          <ul
            role="status"
            className="flex list-disc flex-col gap-1 rounded-xl bg-[#FDECEC] py-3 pr-4 pl-8 text-[14px] text-[#13212E]"
          >
            {sensitiveWarnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-3 text-[14px] leading-relaxed text-[#13212E]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[#1F6F5C]"
              aria-invalid={errors.consent ? 'true' : 'false'}
              aria-describedby="report-consent-error"
              {...register('consent')}
            />
            <span>
              İhbarımın kişisel verilerden arındırılarak anonim istatistiklerde ve erken uyarı
              sisteminde kullanılmasını kabul ediyorum (KVKK aydınlatma metni).
            </span>
          </label>
          <FieldError id="report-consent-error" message={errors.consent?.message} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-[#1F6F5C] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#185A4A] focus:outline-none focus:ring-2 focus:ring-[#1F6F5C]/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Gönderiliyor…' : 'İhbarı gönder'}
        </button>
      </form>

      <p className="text-[13px] leading-relaxed text-[#52606D]">
        Maddi kayıp yaşadıysan önce bankanı ara, ardından resmi şikâyet kanallarına (ör. USOM,
        savcılık) başvur. Kalkan resmi kurumların yerini tutmaz.
      </p>
    </main>
  );
}
