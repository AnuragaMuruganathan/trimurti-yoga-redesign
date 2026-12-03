import type { Metadata, Viewport } from "next";
import { Kodchasan } from "next/font/google";
import { imageManifest } from "@/generated/image-manifest";
import "./globals.css";
import "./hero.css";
import "./trainings.css";
import "./schedule.css";
import "./about.css";
import "./experience.css";
import "./stories.css";
import "./journal.css";
import "./faq.css";
import "./apply.css";
import "./refinements.css";

const kodchasan = Kodchasan({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-kodchasan",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trimurtiyogabali.com"),
  title: "Trimurti Yoga Bali | Yoga Teacher Training in Amed, Bali",
  description:
    "Yoga Alliance certified 100, 200 and 300 hour yoga teacher trainings in Amed, Bali. Traditional teachings, modern methods, accommodation and nourishing meals.",
  icons: {
    icon: "/images/icon-32.png",
    apple: "/images/apple-touch-icon.png",
  },
  openGraph: {
    title: "Trimurti Yoga Bali",
    description: "Find your practice. Become the teacher. Yoga teacher training in Bali.",
    images: [imageManifest.openGraph.src],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#9d1645",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={kodchasan.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
