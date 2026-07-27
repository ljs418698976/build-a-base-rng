export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-6xl font-black">404</h1>
      <p className="mb-6 text-gray-500">
        The page you're looking for doesn't exist (yet). Try one of the links below.
      </p>
      <a href="/" className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700">
        Back to home
      </a>
    </main>
  );
}
