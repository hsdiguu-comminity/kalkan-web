import { useState } from "react";

const securityTools = [
  {
    id: "link-qr",
    title: "Link / QR Tarayıcı",
    summary: "Bağlantıların olası risk seviyesini ve gerekçesini inceler.",
  },
  {
    id: "hash",
    title: "Dosya Hash Kontrolü",
    summary: "Dosya özet değerine göre risk seviyesini ve gerekçeyi gösterir.",
  },
  {
    id: "password",
    title: "Parola Sızıntı Kontrolü",
    summary: "Parolanın sızıntı risk durumunu ve gerekçesini sunar.",
  },
  {
    id: "email-header",
    title: "E-posta Başlığı Analizi",
    summary: "E-posta başlık bilgilerini inceleyip risk seviyesi ve gerekçe üretir.",
  },
];

export default function ToolsPage() {
  const [selectedTool, setSelectedTool] = useState(null);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Güvenlik Araçları</h1>
        <p className="mt-1 text-sm text-gray-600">
          İncelemek istediğin aracı seçerek risk değerlendirmesini görüntüleyebilirsin.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {securityTools.map((tool) => {
          const isSelected = selectedTool?.id === tool.id;

          return (
            <article
              key={tool.id}
              className="rounded-lg border p-4 shadow-sm"
            >
              <h2 className="text-lg font-semibold">{tool.title}</h2>
              <p className="mt-1 text-sm text-gray-600">{tool.summary}</p>
              <button
                type="button"
                onClick={() => setSelectedTool(tool)}
                className="mt-4 rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
              >
                Aracı Seç
              </button>
            </article>
          );
        })}
      </section>

      {selectedTool && (
        <section className="mt-6 rounded-lg border bg-gray-50 p-4">
          <p className="text-sm font-medium">Seçilen Araç: {selectedTool.title}</p>
          <p className="mt-1 text-sm text-gray-700">
            Risk Seviyesi: Bilgi Amaçlı Ön Görünüm — Gerekçe: Henüz mock analiz ekranına bağlanmadı, örnek seçim görünümü gösteriliyor.
          </p>
        </section>
      )}
    </main>
  );
}