import RiskBadge from "../../../components/ui/RiskBadge";
import NextSteps from "./NextSteps";

const LEVELS = {
  low: { title: "Düşük risk görünüyor", border: "border-l-[#2E9E5B]" },
  medium: { title: "Orta düzeyde risk taşıyor", border: "border-l-[#E0A100]" },
  high: { title: "Yüksek risk taşıyor", border: "border-l-[#D64545]" },
};

export default function AnalysisResultCard({ result }) {
  if (!result) return null;

  const level = LEVELS[result.riskLevel] ? result.riskLevel : "medium";
  const { title, border } = LEVELS[level];
  const reasons = result.reasons ?? [];

  return (
    <article
      aria-live="polite"
      className={`flex flex-col gap-4 rounded-2xl border border-[#DCE3E0] border-l-[6px] bg-white p-5 ${border}`}
    >
      <header className="flex flex-wrap items-center gap-3">
        <RiskBadge level={level} />
        <h3 className="text-lg font-semibold text-[#13212E]">{title}</h3>
      </header>

      {reasons.length > 0 && (
        <section aria-labelledby="reasons-title" className="flex flex-col gap-2">
          <h4 id="reasons-title" className="text-[15px] font-semibold text-[#13212E]">
            Gerekçeler
          </h4>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-[#13212E]">
            {reasons.map((reason, index) => (
              // Gerekçeler düz yazı olarak basılır; innerHTML kullanılmaz.
              <li key={`${index}-${reason}`}>{reason}</li>
            ))}
          </ul>
        </section>
      )}

      <NextSteps steps={result.nextSteps} />

      <p className="text-[13px] text-[#52606D]">
        Bu sonuç bir risk değerlendirmesidir, resmi bir karar değildir. Emin olamazsan bir güvenlik
        uzmanına bağlanabilirsin.
      </p>
    </article>
  );
}
