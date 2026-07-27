import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a base RNG 🎲 Calculator — Free Online Tool (2026-07-27)',
  description: 'Interactive Build a base RNG 🎲 calculator for stats, damage, or progression planning.',
};

export default function CalculatorPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">Build a base RNG 🎲 Calculator</h1>
      <p className="mb-6 text-gray-500">Updated 2026-07-27</p>

      <div className="mb-8 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="mb-3 text-xl font-bold">Coming soon</h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          We&apos;re building an interactive Build a base RNG 🎲 calculator based on the in-game mechanics.
          It will be deployed here automatically once the data layer is connected to the
          latest patch.
        </p>
      </div>

      <section className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
        <h2 className="text-xl font-bold">Frequently asked</h2>
        <div>
          <h3 className="font-semibold">Is this calculator free?</h3>
          <p>Yes — completely free, no signup required.</p>
        </div>
        <div>
          <h3 className="font-semibold">How accurate is it?</h3>
          <p>
            Stats mirror the latest public Build a base RNG 🎲 update. We refresh the data on every deploy.
          </p>
        </div>
      </section>
    </main>
  );
}
