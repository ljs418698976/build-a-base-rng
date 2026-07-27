import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a base RNG 🎲 Beginner Guide — How to Start (2026-07-27)',
  description: 'Step-by-step Build a base RNG 🎲 beginner guide for new players.',
};

export default function BeginnerGuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">Build a base RNG 🎲 — Beginner Guide</h1>
      <p className="mb-6 text-gray-500">Updated 2026-07-27</p>

      <article className="prose dark:prose-invert max-w-none space-y-5 leading-relaxed text-gray-800 dark:text-gray-200">
        <p>
          New to Build a base RNG 🎲 on Roblox? This guide walks you through the early game so you don&apos;t fall
          behind other players in your first session.
        </p>

        <h2 className="text-2xl font-bold">1. Redeem all active codes</h2>
        <p>
          The fastest way to get a head start. See the <a className="text-amber-600 underline" href="/codes/">codes page</a>
          for the current list and exact steps.
        </p>

        <h2 className="text-2xl font-bold">2. Pick the right starter</h2>
        <p>
          Early choices usually snowball. The <a className="text-amber-600 underline" href="/tier-list/">tier list</a>
          ranks every option so you know which one to commit to.
        </p>

        <h2 className="text-2xl font-bold">3. Join the official community</h2>
        <p>
          The developer&apos;s Discord / X account usually drops update notes and balance changes
          first. Watching those channels will keep you one step ahead.
        </p>

        <h2 className="text-2xl font-bold">4. Plan your build</h2>
        <p>
          Use the <a className="text-amber-600 underline" href="/calculator/">calculator</a> once
          it goes live to test builds before investing resources.
        </p>
      </article>
    </main>
  );
}
