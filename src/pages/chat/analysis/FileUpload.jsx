import { useRef, useState } from "react";

const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

// Dosyanın kendisi gönderilmez; yalnızca SHA-256 parmak izi (hash) çıkarılır.
async function sha256Hex(file) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUpload({ onSubmit, disabled = false }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  function selectFile(candidate) {
    setError("");
    if (!candidate) return;
    if (candidate.size === 0) {
      setError("Bu dosya boş görünüyor. Başka bir dosya seç.");
      return;
    }
    if (candidate.size > MAX_SIZE_BYTES) {
      setError(`Dosya çok büyük. En fazla ${MAX_SIZE_MB} MB yükleyebilirsin.`);
      return;
    }
    setFile(candidate);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    selectFile(event.dataTransfer.files?.[0]);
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
      const sha256 = await sha256Hex(file);
      await onSubmit({ name: file.name, size: file.size, type: file.type, sha256 });
      clearFile();
    } catch {
      setError("Dosya işlenemedi. Lütfen tekrar dene.");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center ${
          isDragging ? "border-[#0E7C66] bg-[#DDF3EC]" : "border-[#B7C4BF] bg-white"
        }`}
      >
        <p className="text-[15px] text-[#13212E]">Dosyayı buraya bırak ya da seç</p>
        <p className="text-[13px] text-[#52606D]">
          En fazla {MAX_SIZE_MB} MB. Dosyanın kendisi gönderilmez, yalnızca parmak izi (hash) kontrol edilir.
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || isBusy}
          className="min-h-[44px] rounded-[10px] border border-[#B7C4BF] bg-white px-4 text-sm font-semibold text-[#13212E] hover:bg-[#F4F7F6] disabled:opacity-50"
        >
          Dosya seç
        </button>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          aria-label="Analiz için dosya seç"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />
      </div>

      {file && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE3E0] bg-[#F4F7F6] px-4 py-3">
          <div className="min-w-0">
            {/* Dosya adı kullanıcıdan gelir: yalnızca düz metin olarak basılır */}
            <p className="break-all text-[15px] font-semibold text-[#13212E]">{file.name}</p>
            <p className="text-[13px] text-[#52606D]">{formatSize(file.size)}</p>
          </div>
          <div className="flex gap-2">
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
              {isBusy ? "Hazırlanıyor..." : "Analiz et"}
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
