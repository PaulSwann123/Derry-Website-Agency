import Link from "next/link";
import { ArrowRight } from "./Icons";

export function CtaBand({
  title = "Ready for a better website?",
  body = "Tell us about your business and we’ll come back with a clear, fixed quotation — with no obligation.",
}: { title?: string; body?: string }) {
  return (
    <section className="bg-electric-500 text-white">
      <div className="container-x flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-white/85">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/request-a-quote" className="btn bg-white text-navy-900 hover:bg-electric-50">
            Get a free quote <ArrowRight />
          </Link>
          <Link href="/contact" className="btn border border-white/40 text-white hover:border-white">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
