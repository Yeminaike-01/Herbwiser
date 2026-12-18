const QA = [
  ["Is HerbWise medical advice?", "No. It is a general guide to help you ask better questions. Always check with your doctor or pharmacist before changing what you take, especially if you are pregnant or on medication."],
  ["Where is my health profile stored?", "Only in your browser on this device. Nothing is sent to a server, and you can clear it any time with \"Clear all\"."],
  ["Why does natural not mean unlimited?", "Many fruits and herbs are active. In large amounts they can lower blood sugar or blood pressure, thin the blood or change how medicines work."],
  ["What do Enjoy, Ask first and Avoid mean?", "Enjoy: fine in the usual amount. Ask first: talk to your doctor before taking it regularly. Avoid: best left out for your profile unless your doctor says otherwise."],
  ["How does Today's basket work?", "Add servings of what you plan to have today. Each item has an upper limit, and the basket warns you when you go over it or when something needs a doctor's check."],
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-24 sm:px-6">
      <h2 className="text-center font-display text-4xl font-extrabold tracking-tight">Questions, answered</h2>
      <div className="mt-8 space-y-3">
        {QA.map(([q, a]) => (
          <details key={q} className="group rounded-2xl bg-white p-5 ring-1 ring-leaf-900/5 transition open:shadow-lg open:shadow-leaf-900/5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-100 text-leaf-800 transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-leaf-800/80">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
