const STEPS = [
  { n: "01", icon: "🩺", title: "Tell us about you", body: "Tick anything that applies: pregnancy, diabetes, blood pressure, kidneys or medicines.", cls: "from-leaf-100 to-leaf-50 md:col-span-2" },
  { n: "02", icon: "🔎", title: "See your verdicts", body: "Every fruit and herb is sorted into Enjoy, Ask first or Avoid, just for you.", cls: "from-turmeric-100 to-cream-50" },
  { n: "03", icon: "🧺", title: "Plan today's basket", body: "Add servings and we warn you before you go over a safe limit.", cls: "from-zobo-100 to-cream-50" },
  { n: "04", icon: "🍵", title: "Cook something lovely", body: "Each item comes with a simple recipe, from golden milk to low-sugar zobo.", cls: "from-cream-200 to-turmeric-50 md:col-span-2" },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="max-w-2xl">
        <p className="font-display font-semibold text-leaf-600">How it works</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">From curious to confident in four steps.</h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {STEPS.map((s) => (
          <div
            key={s.n}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br p-7 ring-1 ring-leaf-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-leaf-900/5 ${s.cls}`}
          >
            <span aria-hidden className="absolute -right-2 -top-4 font-display text-8xl font-extrabold text-leaf-900/5">
              {s.n}
            </span>
            <span aria-hidden className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              {s.icon}
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
            <p className="mt-2 max-w-sm text-leaf-800/75">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
