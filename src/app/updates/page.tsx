import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a base RNG 🎲 Updates — Patch Notes (2026-07-27)',
  description: 'Latest Build a base RNG 🎲 patch notes and update history.',
};

export default function UpdatesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">Build a base RNG 🎲 Updates</h1>
      <p className="mb-6 text-gray-500">Updated 2026-07-27</p>

      <div className="rounded-xl border border-gray-200 p-6 text-sm dark:border-gray-800">
        <h2 className="mb-2 text-xl font-bold">Latest</h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Patch notes will appear here automatically as new Build a base RNG 🎲 updates go live. Refresh
          this page in a few hours once we re-crawl the source.
        </p>
      </div>
    </main>
  );
}
