"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-orange-500 dark:text-sky-400 mb-4">
          Something went wrong!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
          We apologize for the inconvenience. An unexpected error has occurred on this page.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => reset()}
            className="px-6 py-2 bg-orange-500 dark:bg-sky-500 text-white rounded-xl font-semibold hover:bg-gray-900 dark:hover:bg-white dark:hover:text-gray-900 transition-all shadow-lg"
          >
            Try again
          </button>
          <Link
            href="/"
            className="px-6 py-2 border-2 border-orange-500 dark:border-sky-400 text-orange-600 dark:text-sky-400 rounded-xl font-semibold hover:bg-gray-900 hover:border-gray-900 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-gray-900 transition-all"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
