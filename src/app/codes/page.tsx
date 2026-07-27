import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Build a base RNG 🎲 Codes — Active & Working (2026-07-27)',
  description: 'Find all working Build a base RNG 🎲 codes, how to redeem, and where to find new ones.',
};

export default function CodesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">Build a base RNG 🎲 Codes</h1>
      <p className="mb-6 text-gray-500">Updated 2026-07-27</p>

      <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/40 dark:bg-amber-950/20">
        <h2 className="mb-1 text-lg font-semibold">How to redeem codes</h2>
        <ol className="ml-5 list-decimal space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <li>Open Build a base RNG 🎲 in Roblox</li>
          <li>Click the <strong>Codes</strong> button on the side of the screen</li>
          <li>Paste a code from the table below</li>
          <li>Press <strong>Redeem</strong> to claim your reward</li>
        </ol>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-2xl font-bold">Active codes</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Code</th>
                <th className="px-4 py-3 text-left font-semibold">Reward</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100 dark:border-gray-800">
                <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                  Code list is being compiled. Bookmark this page — it&apos;ll update automatically as
                  new codes drop.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 p-5 text-sm dark:border-gray-800">
        <h2 className="mb-2 text-lg font-semibold">Where do new codes come from?</h2>
        <p>
          New Build a base RNG 🎲 codes are usually dropped on the developer&apos;s official Discord, X (Twitter), or
          during milestone events (likes, visits). We auto-refresh this list every few hours.
        </p>
      </section>
    </main>
  );
}
