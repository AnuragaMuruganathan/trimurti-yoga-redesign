import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy policy | Trimurti Yoga Bali",
  description: "How the Trimurti Yoga Bali application form handles your details before and during the WhatsApp handoff.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page" id="main-content">
        <div className="container">
          <h1>Privacy policy</h1>
          <section>
            <h2>Your application</h2>
            <p>The form prepares your enquiry in the browser. It does not store or send your details to a Trimurti website database.</p>
          </section>
          <section>
            <h2>WhatsApp handoff</h2>
            <p>Continue on WhatsApp opens a pre-filled message. Nothing is sent until you review and send it in WhatsApp.</p>
          </section>
          <section>
            <h2>Details you choose to share</h2>
            <p>Your name, email, WhatsApp number, course, dates, accommodation choice, and any notes are included in the prepared message. When you send it, WhatsApp processes those details under its own terms and privacy policy.</p>
          </section>
          <section>
            <h2>Payments</h2>
            <p>This website does not collect card or payment details. Ask the team for current pricing, payment terms, cancellation terms, and refund terms before paying.</p>
          </section>
          <section>
            <h2>Questions</h2>
            <p>For privacy or application questions, email <a href="mailto:ajay.sharma.trimurtiyoga@gmail.com">ajay.sharma.trimurtiyoga@gmail.com</a>.</p>
          </section>
        </div>
      </main>
      <footer className="legal-footer"><Link href="/">Back to Trimurti Yoga Bali</Link></footer>
    </>
  );
}
