import Link from 'next/link';
import { getGameConfig } from '@/lib/data';

const config = getGameConfig();

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <section className="mb-12 text-center">
        <p className="mb-3 text-sm uppercase tracking-widest text-amber-600 dark:text-amber-400">
          Strategy / Tower Defense ✅
        </p>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-6xl">
          {config.game.name}
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          {config.seo.siteDescription}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
            Live: 24.4K ✅
          </span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
            Rating: 98% ✅
          </span>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300">
            🟢 Explosive Growth（并发持续上升：24.4K→26.2K，Rolimon&#x27;s 趋势 4天前活跃）
          </span>
        </div>
      </section>

      <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-2xl font-bold">Why {config.game.name}?</h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300"></p>
        <p className="mt-4 text-xs text-gray-500">
          Source: <a className="underline" href="https://ludusdex.com/weekly/2026-07-26/roblox-trend-evening-report">ludusdex weekly report</a> · Updated 2026-07-27
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {config.routes.map((r) => (
          <Link
            key={r.path}
            href={`${r.path === '/' ? '' : r.path}/`}
            className="group rounded-xl border border-gray-200 p-5 transition hover:border-amber-500 hover:shadow-md dark:border-gray-800"
          >
            <h3 className="text-lg font-semibold group-hover:text-amber-600">{r.title}</h3>
            <p className="mt-1 text-sm text-gray-500">/{r.path === '/' ? '' : r.path}</p>
          </Link>
        ))}
      </section>

      <section className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900/40 dark:bg-amber-950/20">
        <h2 className="mb-2 text-xl font-bold">About this site</h2>
        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          This site is an unofficial fan-made companion for {config.game.name} on Roblox.
          It is auto-generated from public trend reports and updated regularly. Not affiliated with
          Roblox Corporation or the game&apos;s developer.
        </p>
      </section>
    </main>
  );
}
