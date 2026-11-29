"use client";

import { useEffect, useRef } from "react";
import { MdClose, MdOpenInNew } from "react-icons/md";

const NEW_SITE_URL = "https://marchelk.vercel.app/";

export default function MigrationNotice() {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement;
        dialog?.showModal();
        document.body.style.overflow = "hidden";

        const restorePage = () => {
            document.body.style.overflow = previousOverflow;
            if (previousFocus instanceof HTMLElement) previousFocus.focus();
        };
        dialog?.addEventListener("close", restorePage);

        return () => {
            dialog?.removeEventListener("close", restorePage);
            dialog?.close();
            restorePage();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="migration-title"
            aria-describedby="migration-description"
            lang="en"
            className="migration-dialog m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[2rem] border-2 border-orange-300 bg-orange-50 p-0 text-gray-900 shadow-2xl dark:border-sky-400/50 dark:bg-gray-900 dark:text-white sm:w-[80vw] lg:w-[70vw]"
        >
            <div className="relative flex min-h-[50dvh] flex-col items-center justify-center px-6 py-16 text-center sm:px-16 sm:py-20">
                <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    aria-label="Dismiss notice"
                    className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full text-orange-800 transition-colors hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 dark:text-sky-200 dark:hover:bg-sky-400/10 dark:focus-visible:outline-sky-300"
                >
                    <MdClose className="size-6" />
                </button>

                <h2
                    id="migration-title"
                    className="font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight text-orange-900 dark:text-sky-100 sm:text-5xl"
                >
                    This portfolio is moving.
                </h2>
                <p
                    id="migration-description"
                    className="mt-6 max-w-lg text-base leading-relaxed text-orange-950/80 dark:text-sky-100/80 sm:text-lg"
                >
                    This portfolio will soon move to{" "}
                    <span className="font-semibold text-orange-900 dark:text-sky-200">marchelk.vercel.app</span>.
                    {" "}Visit the new website for the latest version, or stay here for now.
                </p>

                <div className="mt-10 flex w-full max-w-md flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                    <a
                        href={NEW_SITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-orange-700 px-7 py-3 font-semibold text-white transition-colors hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 dark:bg-sky-400 dark:text-gray-950 dark:hover:bg-sky-300 dark:focus-visible:outline-sky-300"
                    >
                        Go to Link
                        <MdOpenInNew aria-hidden="true" className="size-5" />
                    </a>
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        className="min-h-12 flex-1 rounded-full border border-orange-900/25 px-7 py-3 font-semibold text-orange-950 transition-colors hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 dark:border-sky-200/30 dark:text-sky-100 dark:hover:bg-sky-400/10 dark:focus-visible:outline-sky-300"
                    >
                        OK, Stay Here
                    </button>
                </div>
            </div>
        </dialog>
    );
}
