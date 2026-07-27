import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-4xl font-extrabold tracking-tight">Terms of Service</h1>
      <article className="prose dark:prose-invert max-w-none space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
        <p>By using this website you agree to use it for informational purposes only. All game content, trademarks, and related assets belong to their respective owners. This site is not affiliated with Roblox Corporation or the developers of Build a base RNG 🎲.</p>
        <p>We do not collect personal data. The site is provided &#x27;as is&#x27; without warranty of any kind.</p>
      </article>
    </main>
  );
}
