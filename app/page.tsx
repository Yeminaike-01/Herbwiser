"use client";

import { useCallback, useMemo, useState } from "react";
import Basket from "@/components/Basket";
import DoctorChat from "@/components/DoctorChat";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ItemCard from "@/components/ItemCard";
import ItemDrawer from "@/components/ItemDrawer";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import ProfilePanel from "@/components/ProfilePanel";
import SummaryBar from "@/components/SummaryBar";
import { Flag, ITEMS, Level } from "@/lib/data";
import { evaluate } from "@/lib/rules";
import { useLocalState } from "@/lib/useLocalState";
import { usePhotos } from "@/lib/usePhotos";

type Filter = "All" | "Fruit" | "Herb" | "Saved";
const FILTERS: { key: Filter; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Fruit", label: "🍉 Fruits" },
  { key: "Herb", label: "🌿 Herbs" },
  { key: "Saved", label: "❤️ Saved" },
];

export default function Home() {
  const [flags, setFlags] = useLocalState<Flag[]>("herbwise:flags", []);
  const [favourites, setFavourites] = useLocalState<string[]>("herbwise:favourites", []);
  const [basket, setBasket] = useLocalState<Record<string, number>>("herbwise:basket", {});
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const photos = usePhotos();
  const [basketOpen, setBasketOpen] = useState(false);

  const toggleFlag = (flag: Flag) =>
    setFlags((prev) => (prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]));
  const toggleFavourite = (id: string) =>
    setFavourites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  const changeBasket = useCallback(
    (id: string, delta: number) =>
      setBasket((prev) => {
        const next = { ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) };
        if (next[id] === 0) delete next[id];
        return next;
      }),
    [setBasket],
  );

  // Verdicts for every item, independent of search/filter (used by the summary bar).
  const verdicts = useMemo(() => new Map(ITEMS.map((i) => [i.id, evaluate(i, flags)])), [flags]);

  const counts = useMemo(() => {
    const c: Record<Level, number> = { ok: 0, ask: 0, avoid: 0 };
    verdicts.forEach((v) => c[v.level]++);
    return c;
  }, [verdicts]);

  const results = useMemo(() => {
    const order = { avoid: 0, ask: 1, ok: 2 };
    const q = query.trim().toLowerCase();
    return ITEMS.filter(
      (i) =>
        (filter === "All" || (filter === "Saved" ? favourites.includes(i.id) : i.kind === filter)) &&
        (i.name.toLowerCase().includes(q) || i.tagline.toLowerCase().includes(q)),
    )
      .map((item) => ({ item, verdict: verdicts.get(item.id)! }))
      .sort((a, b) => order[a.verdict.level] - order[b.verdict.level] || a.item.name.localeCompare(b.item.name));
  }, [query, filter, favourites, verdicts]);

  const basketCount = Object.values(basket).reduce((a, b) => a + b, 0);
  const openItem = ITEMS.find((i) => i.id === openId) ?? null;
  const closeDrawer = useCallback(() => setOpenId(null), []);
  const closeBasket = useCallback(() => setBasketOpen(false), []);

  return (
    <>
      <Nav basketCount={basketCount} onOpenBasket={() => setBasketOpen(true)} />
      <main>
        <Hero photos={photos} />
        <Marquee />

        <section id="checker" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-display font-semibold text-leaf-600">The checker</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What&apos;s good for you today?</h2>
            </div>
            <p className="max-w-sm text-leaf-800/75">Items that need care rise to the top, so nothing important gets missed.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ProfilePanel flags={flags} onToggle={toggleFlag} onClear={() => setFlags([])} />
            </div>

            <div aria-labelledby="results-title">
              <h3 id="results-title" className="sr-only">Fruits and herbs</h3>
              <SummaryBar counts={counts} total={ITEMS.length} hasProfile={flags.length > 0} />

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-leaf-800/50">
                    🔍
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search ginger, zobo, pawpaw..."
                    aria-label="Search fruits and herbs"
                    className="w-full rounded-2xl border-0 bg-white py-3.5 pl-11 pr-4 text-sm shadow-sm ring-1 ring-leaf-900/10 transition placeholder:text-leaf-800/40 focus:outline-none focus:ring-2 focus:ring-leaf-500"
                  />
                </div>
                <div className="no-scrollbar flex shrink-0 gap-1 overflow-x-auto rounded-2xl bg-white p-1 shadow-sm ring-1 ring-leaf-900/10" role="group" aria-label="Filter">
                  {FILTERS.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setFilter(f.key)}
                      aria-pressed={filter === f.key}
                      className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                        filter === f.key ? "bg-leaf-900 text-white shadow-md" : "text-leaf-800 hover:bg-leaf-50"
                      }`}
                    >
                      {f.label}
                      {f.key === "Saved" && favourites.length > 0 && <span className="ml-1 opacity-70">{favourites.length}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {results.length === 0 ? (
                <div className="mt-4 rounded-3xl bg-white p-10 text-center ring-1 ring-leaf-900/5">
                  <p className="text-5xl" aria-hidden>{filter === "Saved" ? "🤍" : "🥕"}</p>
                  <p className="mt-3 font-display text-lg font-bold">
                    {filter === "Saved" && !query ? "No favourites yet" : `Nothing matches "${query}"`}
                  </p>
                  <p className="mt-1 text-sm text-leaf-800/70">
                    {filter === "Saved" && !query ? "Tap the heart on any card to save it here." : "Try a different name or clear the filter."}
                  </p>
                </div>
              ) : (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map(({ item, verdict }, i) => (
                    <ItemCard
                      key={`${item.id}-${filter}`}
                      index={i}
                      item={item}
                      photo={photos[item.id]}
                      verdict={verdict}
                      favourite={favourites.includes(item.id)}
                      inBasket={basket[item.id] ?? 0}
                      onOpen={() => setOpenId(item.id)}
                      onFavourite={() => toggleFavourite(item.id)}
                      onAdd={() => changeBasket(item.id, 1)}
                    />
                  ))}
                </div>
              )}

              <p className="mt-8 flex gap-3 rounded-2xl bg-turmeric-100 p-4 text-sm text-leaf-900">
                <span aria-hidden className="text-lg">⚠️</span>
                <span>
                  This guide gives general information and is not a prescription. Herbs can interact with medicines. If you are pregnant,
                  on medication, or managing a condition, speak to your doctor or pharmacist before changing what you take.
                </span>
              </p>
            </div>
          </div>
        </section>

        <HowItWorks />
        <Faq />
      </main>
      <Footer />

      <ItemDrawer
        item={openItem}
        photo={openItem ? photos[openItem.id] : undefined}
        verdict={openItem ? verdicts.get(openItem.id)! : null}
        inBasket={openItem ? basket[openItem.id] ?? 0 : 0}
        onClose={closeDrawer}
        onAdd={() => openItem && changeBasket(openItem.id, 1)}
      />
      <Basket
        open={basketOpen}
        onClose={closeBasket}
        basket={basket}
        flags={flags}
        onChange={changeBasket}
        onClear={() => setBasket({})}
      />
      <DoctorChat flags={flags} />
    </>
  );
}
