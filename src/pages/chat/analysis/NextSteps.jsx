export default function NextSteps({ steps = [] }) {
  if (!steps.length) return null;

  return (
    <section aria-labelledby="next-steps-title" className="flex flex-col gap-2">
      <h4 id="next-steps-title" className="text-[15px] font-semibold text-[#13212E]">
        Ne yapmalı?
      </h4>
      <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-[#13212E]">
        {steps.map((step, index) => (
          // Metin düz yazı olarak basılır; innerHTML kullanılmaz.
          <li key={`${index}-${step}`}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
