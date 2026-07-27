import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-4xl font-extrabold tracking-tight">About</h1>
      <article className="prose dark:prose-invert max-w-none space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
        <p>This site is an unofficial fan-made companion for Build a base RNG 🎲 on Roblox. It is auto-generated from public trend reports and updated daily. Not affiliated with Roblox Corporation or the game&#x27;s developer.</p>
        <p>For questions or to report issues, please open a GitHub issue on the repository linked in the footer.</p>
      </article>
    </main>
  );
}
