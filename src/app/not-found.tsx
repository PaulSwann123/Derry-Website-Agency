import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-x py-28">
        <p className="eyebrow">404</p>
        <h1 className="h-section mt-3">We couldn’t find that page.</h1>
        <p className="lead mt-4 max-w-xl">The page may have moved, or the link may be incorrect.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/contact" className="btn-outline">Contact us</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
