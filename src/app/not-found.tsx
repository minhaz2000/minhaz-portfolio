import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Page not found" };

/** 404 page, styled like a section header. */
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-slate-400">
        <span className="text-accent">404</span>
        <span aria-hidden="true">/</span>
        <span>Not found</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </p>
      <h1 className="mt-6 font-serif text-5xl tracking-tight text-white sm:text-6xl">This page does not exist.</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-400">
        The link may be broken, or the page may have moved.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex w-fit items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-navy-950 hover:bg-accent-strong"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to the home page
      </Link>
    </div>
  );
}
