// Alp — İhbar gönderildikten sonraki ekran. Bilgiler ReportFormPage'in navigate state'inden gelir;
// sayfa yenilenirse state kaybolur ve genel teşekkür mesajı gösterilir.
import { Link, useLocation } from 'react-router-dom';
import { categoryLabel } from '../../lib/validation/reportSchema';

const STATUS_TEXT = {
  pending: 'İnceleme bekliyor',
  verified: 'Doğrulandı',
  rejected: 'Reddedildi',
};

export default function ReportSuccessPage() {
  const { state } = useLocation();
  const reportId = typeof state?.reportId === 'string' ? state.reportId : null;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
      <section
        aria-labelledby="report-success-title"
        className="flex flex-col gap-4 rounded-2xl border border-[#DCE3E0] border-l-[6px] border-l-[#2E9E5B] bg-white p-5 sm:p-6"
      >
        <h1 id="report-success-title" className="text-2xl font-bold text-[#13212E]">
          İhbarın alındı, teşekkürler!
        </h1>
        <p className="text-[15px] leading-relaxed text-[#13212E]">
          Güvenlik ekibimiz ihbarını inceleyecek. Kişisel bilgiler maskelendikten sonra ihbarın
          anonim olarak dolandırıcılık istatistiklerine ve erken uyarı sistemine eklenir.
        </p>

        {reportId && (
          <dl className="grid grid-cols-1 gap-3 rounded-xl bg-[#F4F7F6] p-4 text-[14px] sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <dt className="text-[#52606D]">Takip numarası</dt>
              <dd className="font-mono font-semibold break-all text-[#13212E]">{reportId}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[#52606D]">Tür</dt>
              <dd className="font-semibold text-[#13212E]">{categoryLabel(state.category)}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[#52606D]">Durum</dt>
              <dd className="font-semibold text-[#13212E]">
                {STATUS_TEXT[state.status] ?? STATUS_TEXT.pending}
              </dd>
            </div>
          </dl>
        )}
      </section>

      <section aria-labelledby="next-steps-title" className="flex flex-col gap-3">
        <h2 id="next-steps-title" className="text-lg font-semibold text-[#13212E]">
          Şimdi ne yapmalısın?
        </h2>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-[#13212E]">
          <li>Şüpheli linke tıklama, numarayı geri arama ve mesajı yanıtlama.</li>
          <li>Para gönderdiysen hemen bankanı ara ve işlemi bildir.</li>
          <li>Şifreni paylaştıysan ilgili hesabın şifresini değiştir ve 2FA'yı aç.</li>
        </ul>
      </section>

      <nav aria-label="İhbar sonrası bağlantılar" className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/ihbar"
          className="rounded-xl bg-[#1F6F5C] px-5 py-3 text-center text-[15px] font-semibold text-white hover:bg-[#185A4A]"
        >
          Yeni ihbar gönder
        </Link>
        <Link
          to="/dashboard"
          className="rounded-xl border border-[#1F6F5C] px-5 py-3 text-center text-[15px] font-semibold text-[#1F6F5C] hover:bg-[#F4F7F6]"
        >
          Dolandırıcılık istatistiklerini gör
        </Link>
      </nav>
    </main>
  );
}
