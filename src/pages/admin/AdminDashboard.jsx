import { useState } from "react";

export default function AdminDashboard() {
  // Şimdilik sahte (örnek) istatistik verileri
  const [stats] = useState([
    { title: "Toplam Kullanıcı", value: "1.248", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { title: "Bekleyen İhbarlar", value: "14", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { title: "Onaylanan Dolandırıcılık", value: "382", color: "bg-red-50 text-red-700 border-red-200" },
    { title: "Akademi İçerikleri", value: "27", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  ]);

  // Son gelen örnek ihbarlar
  const recentReports = [
    { id: 1, title: "Sahte Kargo SMS Linki", category: "Oltalama (Phishing)", status: "Bekliyor", date: "10 dk önce" },
    { id: 2, title: "Klonlanmış Banka Giriş Ekranı", category: "Sahte Web Sitesi", status: "Bekliyor", date: "34 dk önce" },
    { id: 3, title: "WhatsApp Hediye Çeki Dolandırıcılığı", category: "Sosyal Mühendislik", status: "Onaylandı", date: "2 saat önce" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Üst Başlık ve Menü */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kalkan Admin Paneli</h1>
          <p className="text-sm text-slate-500">Sistem özeti ve hızlı yönetim ekranı</p>
        </div>

        {/* Diğer 3 sayfaya geçiş butonları */}
        <div className="flex flex-wrap gap-2">
          <a href="/admin" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            Genel Bakış
          </a>
          <a href="/admin/users" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-100">
            Kullanıcı Yönetimi
          </a>
          <a href="/admin/reports" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-100">
            İhbar Moderasyonu
          </a>
          <a href="/admin/content" className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-100">
            Akademi İçerikleri
          </a>
        </div>
      </div>

      {/* 4'lü Özet Kartları */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div key={index} className={`rounded-xl border p-5 shadow-sm ${item.color}`}>
            <p className="text-sm font-medium opacity-80">{item.title}</p>
            <p className="mt-2 text-3xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Son Gelen İhbarlar Tablosu */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">Son Gelen İhbarlar</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="pb-3 font-medium">İhbar Başlığı</th>
                <th className="pb-3 font-medium">Kategori</th>
                <th className="pb-3 font-medium">Durum</th>
                <th className="pb-3 font-medium">Zaman</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{report.title}</td>
                  <td className="py-3 text-slate-600">{report.category}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      report.status === "Bekliyor" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                    }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500">{report.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}