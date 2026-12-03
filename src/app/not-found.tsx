import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found | Trimurti Yoga Bali",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page not-found" id="main-content">
        <div className="container">
          <h1>This page is not on the mat.</h1>
          <p>The page may have moved. Return home to explore trainings, dates, and the Bali experience.</p>
          <Link className="button button-primary" href="/">Return home</Link>
        </div>
      </main>
      <footer className="legal-footer"><Link href="/">Trimurti Yoga Bali</Link></footer>
    </>
  );
}
