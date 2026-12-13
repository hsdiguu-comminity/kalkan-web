import { useState } from "react";

export default function ContentManagement() {
  const [contents, setContents] = useState([
    {
      id: 1,
      title: "Oltalama (Phishing) Saldırıları Nasıl Anlaşılır?",
      category: "Sosyal Mühendislik",
      summary: "Sahte SMS ve e-posta bağlantılarını ayırt etmenin 5 temel yolu.",
      status: "Yayında",
      date: "10.12.2026",
    },
    {
      id: 2,
      title: "İki Aşamalı Doğrulama (2FA) Neden Hayat Kurtarır?",
      category: "Hesap Güvenliği",
      summary: "Şifreniz çalınsa bile hesaplarınızı koruma altına alma rehberi.",
      status: "Taslak",
      date: "12.12.2026",
    },
  ]);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Sosyal Mühendislik");
  const [summary, setSummary] = useState("");

  const handleAddContent = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    const newItem = {
      id: Date.now(),
      title,
      category,
      summary,
      status: "Yayında",
      date: new Date().toLocaleDateString("tr-TR"),
    };

    setContents([newItem, ...contents]);
    setTitle("");
    setSummary("");
  };

  const togglePublish = (id) => {
    setContents(
      contents.map((c) =>
        c.id === id ? { ...c, status: c.status === "Yayında" ? "Taslak" : "Yayında" } : c
      )
    );
  };

  const handleDelete = (id) => {
    setContents(contents.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">Akademi İçerik Yönetimi</h1>
        <p className="text-sm text-slate-500">Siber güvenlik eğitim makalelerini ve rehberlerini yönetin</p>
      </div>

      {/* Yeni İçerik Ekleme Formu */}
      <form onSubmit={handleAddContent} className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">Yeni Akademi İçeriği Ekle</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">İçerik Başlığı</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: Güçlü Parola Oluşturma Rehberi"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            >
              <option value="Sosyal Mühendislik">Sosyal Mühendislik</option>
              <option value="Hesap Güvenliği">Hesap Güvenliği</option>
              <option value="Bankacılık ve Finans">Bankacılık ve Finans</option>
              <option value="Mobil Güvenlik">Mobil Güvenlik</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <label className="mb-1 block text-xs font-medium text-slate-700">İçerik Özeti / Metni</label>
          <textarea
            rows="3"
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Eğitim içeriğinin özetini veya ana metnini yazın..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            İçeriği Yayınla
          </button>
        </div>
      </form>

      {/* Mevcut İçerikler Listesi */}
      <div className="space-y-4">
        {contents.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-blue-600">{item.category}</span>
                <span className="text-xs text-slate-400">• {item.date}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    item.status === "Yayında"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => togglePublish(item.id)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.status === "Yayında" ? "Taslağa Çek" : "Yayınla"}
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}