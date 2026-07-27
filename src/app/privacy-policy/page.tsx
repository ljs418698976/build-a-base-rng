import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <article className="prose dark:prose-invert max-w-none space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
        <p>This site does not require an account and does not collect personal data. Anonymous traffic analytics may be collected via standard server logs and any analytics provider configured by the operator.</p>
        <p>We do not place advertising cookies or use third-party tracking technologies.</p>
      </article>
    </main>
  );
}
