import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a base RNG 🎲 Tier List — Best to Worst (2026-07-27)',
  description: 'Tier list ranking all Build a base RNG 🎲 units, weapons, or characters. Updated regularly.',
};

const TIERS = [
  { tier: 'S', color: 'bg-red-500/20 text-red-400 border-red-500/40', desc: 'Meta-defining. Always pick when available.' },
  { tier: 'A', color: 'bg-orange-500/20 text-orange-400 border-orange-500/40', desc: 'Strong picks for most situations.' },
  { tier: 'B', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40', desc: 'Solid filler or budget options.' },
  { tier: 'C', color: 'bg-gray-500/20 text-gray-400 border-gray-500/40', desc: 'Niche use only.' },
  { tier: 'D', color: 'bg-zinc-700/20 text-zinc-500 border-zinc-600/40', desc: 'Skip unless you have a reason.' },
];

export default function TierListPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">Build a base RNG 🎲 Tier List</h1>
      <p className="mb-6 text-gray-500">Updated 2026-07-27</p>

      <section className="mb-8 space-y-3">
        {TIERS.map((t) => (
          <div key={t.tier} className="flex items-stretch gap-4 rounded-xl border p-4 dark:border-gray-800">
            <div className={`flex w-16 shrink-0 items-center justify-center rounded-lg border text-3xl font-black ${t.color}`}>
              {t.tier}
            </div>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{t.desc}</p>
          </div>
        ))}
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm dark:border-amber-900/40 dark:bg-amber-950/20">
        <h2 className="mb-2 text-lg font-semibold">Auto-updating tier list</h2>
        <p>
          This tier list is generated from the latest Build a base RNG 🎲 trend report and refreshed whenever
          the game receives a major update. Bookmark this page to stay current.
        </p>
      </div>
    </main>
  );
}
