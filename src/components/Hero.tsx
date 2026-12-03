import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import ResponsiveImage from "./ResponsiveImage";
import { nextSession } from "@/data/training";

export default function Hero() {
  return (
    <section className="hero hero-home" id="home" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title"><span>Yoga teacher</span><span>training in Bali.</span></h1>
          <p className="hero-intro">Multi-style, Yoga Alliance certified trainings guided by Indian and international teachers in Amed.</p>
          <div className="hero-actions">
            <Link className="button button-light" href="/#trainings">Explore trainings <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="hero-apply" href="/#apply">Apply now <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <Link className="hero-session" href="/#dates">
            <CalendarDays size={25} aria-hidden="true" />
            <span><strong>{nextSession.fullDate}</strong><span>Next 200-hour training in Amed</span></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
          <div className="hero-proof"><span>5000+ graduates</span></div>
        </div>
        <div className="hero-collage">
          <div className="hero-photo hero-photo-main">
            <ResponsiveImage name="heroPractice" alt="Trimurti Yoga students practising in the bamboo shala" fill loading="eager" fetchPriority="high" sizes="(max-width: 700px) 400px, 100svh" />
          </div>
          <div className="hero-photo hero-photo-secondary">
            <ResponsiveImage name="heroDetail" alt="A Trimurti teacher guiding students through alignment" fill loading="eager" sizes="(max-width: 700px) 36vw, 22vw" />
          </div>
          <div className="hero-photo hero-photo-community">
            <ResponsiveImage name="heroCommunity" alt="The Trimurti Yoga community together in Bali" fill loading="eager" sizes="(max-width: 700px) 36vw, 22vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
