import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-9xl font-black text-orange-500 dark:text-sky-400 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-8 py-3 bg-orange-500 dark:bg-sky-500 text-white rounded-xl font-semibold hover:bg-gray-900 dark:hover:bg-white dark:hover:text-gray-900 transition-all shadow-lg hover:-translate-y-1"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
