import { useState } from "react";

export default function ReportModeration() {
  const [activeTab, setActiveTab] = useState("Bekliyor");
  const [selectedReport, setSelectedReport] = useState(null);
  const [reports, setReports] = useState([
    {
      id: 101,
      title: "Sahte PTT Kargo SMS Bağlantısı",
      category: "Oltalama (Phishing)",
      target: "http://ptt-kargo-teslimat-tr.xyz",
      reporter: "ahmet@ornek.com",
      description: "Telefonuma gelen SMS'te adres güncellemesi için kredi kartı bilgisi isteniyor.",
      status: "Bekliyor",
      date: "13.12.2026",
    },
    {
      id: 102,
      title: "Sahte Yatırım Danışmanlığı Hesabı",
      category: "Sosyal Mühendislik",
      target: "@borsa_kazanc_vip",
      reporter: "zeynep@ornek.com",
      description: "Yüksek kazanç vaadiyle IBAN'a para transferi talep ediyorlar.",
      status: "Bekliyor",
      date: "13.12.2026",
    },
    {
      id: 103,
      title: "Klonlanmış E-Devlet Giriş Sayfası",
      category: "Sahte Web Sitesi",
      target: "http://turkiye-giris-iade.com",
      reporter: "mehmet@ornek.com",
      description: "Vergi iadesi bahanesiyle T.C. kimlik ve şifre toplayan sahte site.",
      status: "Onaylandı",
      date: "12.12.2026",
    },
  ]);

  const updateReportStatus = (id, newStatus) => {
    setReports(reports.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
    setSelectedReport(null);
  };

  const filteredReports = reports.filter((r) => r.status === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">İhbar Moderasyonu</h1>
        <p className="text-sm text-slate-500">Kullanıcılardan gelen dolandırıcılık bildirimlerini inceleyin ve onaylayın</p>
      </div>

      {/* Durum Sekmeleri */}
      <div className="mb-6 flex gap-2">
        {["Bekliyor", "Onaylandı", "Reddedildi"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {tab} ({reports.filter((r) => r.status === tab).length})
          </button>
        ))}
      </div>

      {/* İhbar Listesi */}
      <div className="grid gap-4">
        {filteredReports.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
            Bu kategoride ihbar bulunmuyor.
          </div>
        ) : (
          filteredReports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    #{report.id}
                  </span>
                  <span className="text-xs font-medium text-blue-600">{report.category}</span>
                  <span className="text-xs text-slate-400">• {report.date}</span>
                </div>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{report.title}</h3>
                <p className="mt-1 text-sm text-slate-600">Hedef: {report.target}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedReport(report)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Detay İncele
                </button>
                {report.status === "Bekliyor" && (
                  <>
                    <button
                      onClick={() => updateReportStatus(report.id, "Onaylandı")}
                      className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                    >
                      Onayla
                    </button>
                    <button
                      onClick={() => updateReportStatus(report.id, "Reddedildi")}
                      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                    >
                      Reddet
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detay Modal Penceresi */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900">{selectedReport.title}</h2>
            <p className="mt-1 text-xs text-slate-500">
              Bildiren: {selectedReport.reporter} | Tarih: {selectedReport.date}
            </p>
            <div className="mt-4 space-y-2 rounded-lg bg-slate-50 p-4 text-sm">
              <p><span className="font-semibold">Kategori:</span> {selectedReport.category}</p>
              <p><span className="font-semibold">Şüpheli Link/Hesap:</span> {selectedReport.target}</p>
              <p><span className="font-semibold">Açıklama:</span> {selectedReport.description}</p>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setSelectedReport(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Kapat
              </button>
              {selectedReport.status === "Bekliyor" && (
                <>
                  <button
                    onClick={() => updateReportStatus(selectedReport.id, "Reddedildi")}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Reddet
                  </button>
                  <button
                    onClick={() => updateReportStatus(selectedReport.id, "Onaylandı")}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Onayla
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}