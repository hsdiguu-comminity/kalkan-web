import { useEffect, useRef, useState } from "react";

const MAX_SIZE_MB = 5;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export default function ScreenshotUpload({ onSubmit, disabled = false }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  // Önizleme adresi bellekte kalmasın diye temizlenir.
  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function selectFile(candidate) {
    setError("");
    if (!candidate) return;
    if (!ALLOWED_TYPES.includes(candidate.type)) {
      setError("Yalnızca PNG, JPEG veya WebP görüntü yükleyebilirsin.");
      return;
    }
    if (candidate.size > MAX_SIZE_BYTES) {
      setError(`Görüntü çok büyük. En fazla ${MAX_SIZE_MB} MB yükleyebilirsin.`);
      return;
    }
    setFile(candidate);
  }

  function clearFile() {
    setFile(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleSubmit() {
    if (!file || isBusy || disabled) return;
    setIsBusy(true);
    setError("");
    try {
      await onSubmit(file);
      clearFile();
    } catch {
      setError("Görüntü gönderilemedi. Lütfen tekrar dene.");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-start gap-2 rounded-2xl border border-[#DCE3E0] bg-white p-5">
        <p className="text-[15px] text-[#13212E]">Şüpheli mesajın ekran görüntüsünü yükle</p>
        <p className="text-[13px] text-[#52606D]">
          PNG, JPEG veya WebP, en fazla {MAX_SIZE_MB} MB. Görüntüdeki yazı okunup analiz edilir.
          Kart numarası veya doğrulama kodu görünen kısımları kırpmanı öneririz.
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || isBusy}
          className="min-h-[44px] rounded-[10px] border border-[#B7C4BF] bg-white px-4 text-sm font-semibold text-[#13212E] hover:bg-[#F4F7F6] disabled:opacity-50"
        >
          Görüntü seç
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          className="hidden"
          aria-label="Ekran görüntüsü seç"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />
      </div>

      {file && previewUrl && (
        <div className="flex flex-col gap-3 rounded-xl border border-[#DCE3E0] bg-[#F4F7F6] p-4">
          <img
            src={previewUrl}
            alt="Yüklenecek ekran görüntüsünün önizlemesi"
            className="max-h-64 w-auto max-w-full self-start rounded-lg border border-[#DCE3E0] object-contain"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={clearFile}
              disabled={isBusy}
              className="min-h-[44px] rounded-[10px] border border-[#B7C4BF] bg-white px-4 text-sm font-semibold text-[#13212E] disabled:opacity-50"
            >
              Kaldır
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={disabled || isBusy}
              className="min-h-[44px] rounded-[10px] bg-[#0E7C66] px-5 text-sm font-semibold text-white hover:bg-[#0A6957] disabled:opacity-50"
            >
              {isBusy ? "Gönderiliyor..." : "Analiz et"}
            </button>
          </div>
        </div>
      )}

      <p role="alert" className="min-h-[1.25rem] text-sm text-[#9A1C13]">
        {error}
      </p>
    </div>
  );
}
