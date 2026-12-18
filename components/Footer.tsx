export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-leaf-950 px-4 pb-10 pt-16 text-cream-100 sm:px-6">
      <div aria-hidden className="absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-leaf-600/30 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
              Eat well. <span className="text-turmeric-300">Know your amount.</span>
            </p>
            <a href="#checker" className="mt-6 inline-flex rounded-2xl bg-turmeric-300 px-6 py-3 font-semibold text-leaf-950 transition hover:-translate-y-0.5">
              Back to the checker ↑
            </a>
          </div>
          <p className="max-w-sm text-sm text-cream-100/60">
            HerbWise gives general information and is not a prescription. Herbs can interact with medicines. If you are pregnant, on
            medication, or managing a condition, speak to your doctor or pharmacist first.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6 text-sm text-cream-100/50">
          <span>🌿 HerbWise · {new Date().getFullYear()}</span>
          <span>Made with ginger, lime and care.</span>
        </div>
      </div>
    </footer>
  );
}
