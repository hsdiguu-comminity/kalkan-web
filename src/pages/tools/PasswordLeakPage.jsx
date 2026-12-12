import { useState } from "react";
import { analyzePasswordLeak } from "../../api/tools";

export default function PasswordLeakPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    setResult(analyzePasswordLeak(passwordInput));
  };

  const pageClass = darkMode
    ? "min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8"
    : "min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8";

  const cardClass = darkMode
    ? "max-w-2xl mx-auto rounded-xl border border-slate-700 bg-slate-800 p-5 md:p-6 space-y-4"
    : "max-w-2xl mx-auto rounded-xl border border-slate-200 bg-white p-5 md:p-6 space-y-4";

  const inputClass = darkMode
    ? "w-full rounded-lg border border-slate-600 bg-slate-900 text-slate-100 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
    : "w-full rounded-lg border border-slate-300 bg-slate-50 text-slate-900 px-3 py-2 text-sm focus:outline-none focus:border-blue-600";

  const resultBoxClass = darkMode
    ? "rounded-lg border border-slate-600 bg-slate-900/60 p-4 space-y-1"
    : "rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1";

  return (
    <div className={pageClass}>
      <div className={cardClass}>
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-semibold">Parola Sızıntı Kontrolü</h1>
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="rounded-lg border border-slate-500 px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            {darkMode ? "Açık Mod" : "Koyu Mod"}
          </button>
        </div>

        <p className="text-sm opacity-85">
          Demo arayüzü: girdiğin değer sunucuya gönderilmeden yalnızca örnek
          kurallarla değerlendirilir ve tahmini risk seviyesi ile gerekçe
          gösterilir. Gerçek hesap parolalarını girmemen önerilir.
        </p>

        <form onSubmit={handleCheck} className="space-y-3">
          <div className="flex gap-2">
            <input
              type={showPassword ? "text" : "password"}
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Örnek bir test parolası gir"
              autoComplete="off"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="shrink-0 rounded-lg border border-slate-500 px-3 py-2 text-xs font-medium cursor-pointer"
            >
              {showPassword ? "Gizle" : "Göster"}
            </button>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto rounded-lg bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 text-sm font-medium cursor-pointer"
          >
            Kontrol Et (Örnek)
          </button>
        </form>

        {result && (
          <div className={resultBoxClass}>
            <p className="text-sm font-semibold">
              Risk Seviyesi: {result.riskLevel}
            </p>
            <p className="text-sm opacity-90">Gerekçe: {result.reason}</p>
          </div>
        )}
      </div>
    </div>
  );
}