"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container-x py-28">
      <p className="eyebrow">Error</p>
      <h1 className="h-section mt-3">Something went wrong.</h1>
      <p className="lead mt-4 max-w-xl">Please try again. If the problem continues, contact us.</p>
      <div className="mt-8 flex gap-3">
        <button className="btn-primary" onClick={reset}>Try again</button>
        <Link href="/" className="btn-outline">Home</Link>
      </div>
    </main>
  );
}
