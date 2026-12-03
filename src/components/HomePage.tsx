import Link from "next/link";
import { ArrowUpRight, BedDouble, MapPin, MessageCircle, Salad } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import ApplicationProvider from "./ApplicationProvider";
import FaqList from "./FaqList";
import Hero from "./Hero";
import ResponsiveImage from "./ResponsiveImage";
import Reveal from "./Reveal";
import ScheduleExplorer from "./ScheduleExplorer";
import SiteHeader from "./SiteHeader";
import TrainingExplorer from "./TrainingExplorer";

const journalPosts = [
  {
    title: "Best Yoga Styles to Learn in Bali: From Hatha to Multistyle",
    image: "journalPortrait" as const,
    href: "https://trimurtiyogabali.com/best-yoga-styles-to-learn-in-bali-from-hatha-to-multistyle/",
  },
  {
    title: "How to Start Your Career as a Yoga Teacher After YTT",
    image: "journalCareer" as const,
    href: "https://trimurtiyogabali.com/how-to-start-your-career-as-a-yoga-teacher-after-ytt/",
  },
  {
    title: "10 Powerful Pranayama Techniques Every Yogi Must Learn",
    image: "journalBreath" as const,
    href: "https://trimurtiyogabali.com/10-powerful-pranayama-techniques-every-yogi-must-learn/",
  },
];

export default function HomePage() {
  return (
    <ApplicationProvider>
      <SiteHeader />
      <main id="main-content">
        <Hero />

        <section className="section fit-section trainings" id="trainings" aria-labelledby="trainings-title">
          <div className="container">
            <Reveal className="section-intro">
              <h2 id="trainings-title">Choose your training.</h2>
              <p>Start with a focused module, build a teaching foundation, or refine your existing practice.</p>
            </Reveal>
            <TrainingExplorer />
          </div>
        </section>

        <section className="section fit-section schedule" id="dates" aria-labelledby="dates-title">
          <div className="container schedule-grid">
            <Reveal className="schedule-copy">
              <h2 id="dates-title">Train in Bali in 2027.</h2>
              <p>Small-group, all-inclusive trainings at Kelapa Cottage in Amed. Pick a date to begin your application.</p>
            </Reveal>
            <ScheduleExplorer />
          </div>
        </section>

        <section className="section fit-section about" id="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <Reveal className="about-copy">
              <h2 id="about-title">Yoga that respects your body.</h2>
              <p>Indian and international teachers bring Eastern philosophy and modern anatomy together. Every practice respects different bodies, needs and abilities.</p>
              <div className="principles">
                <div><strong>Spiritual, not religious</strong><p>Open to every background and belief.</p></div>
                <div><strong>Meditation in everything</strong><p>Breath and awareness woven into each day.</p></div>
                <div><strong>Not just for teachers</strong><p>Deepen your practice or learn to guide others.</p></div>
              </div>
              <div className="accreditation">
                <ResponsiveImage name="yogaAlliance" alt="Yoga Alliance registered yoga school" sizes="145px" />
                <span>Certified training and lifelong connection.</span>
              </div>
            </Reveal>
            <Reveal className="about-media">
              <div className="about-photo about-photo-main"><ResponsiveImage name="resortTraining" alt="Trimurti students practising meditation in Bali" fill sizes="(max-width: 900px) calc(100vw - 10px), 58vw" /></div>
              <div className="about-photo"><ResponsiveImage name="maskResort" alt="A teacher supporting a student during a Yin practice" fill sizes="(max-width: 900px) calc((100vw - 15px) / 2), 26vw" /></div>
              <div className="about-photo"><ResponsiveImage name="community" alt="A Balinese blessing during the training journey" fill sizes="(max-width: 900px) calc((100vw - 15px) / 2), 26vw" /></div>
            </Reveal>
          </div>
        </section>

        <section className="section fit-section experience" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <Reveal className="section-intro">
              <h2 id="experience-title">Life at Kelapa Cottage.</h2>
              <p>A peaceful coastal setting, thoughtful comforts and fresh food give you space to focus on learning.</p>
            </Reveal>
            <div className="experience-mosaic">
              <Reveal className="experience-practice">
                <article className="experience-card">
                  <div className="experience-image"><ResponsiveImage name="practice" alt="Open bamboo yoga shala surrounded by tropical nature" fill sizes="(max-width: 900px) calc(100vw - 10px), 56vw" /></div>
                  <div className="experience-body"><h3>A bamboo shala in nature</h3><p>Practice surrounded by tropical views and the sounds of Amed.</p></div>
                </article>
              </Reveal>
              <Reveal className="experience-stay">
                <article className="experience-card stay-card">
                  <div className="experience-body experience-feature">
                    <span className="experience-icon"><BedDouble size={34} aria-hidden="true" /></span>
                    <span className="experience-divider" aria-hidden="true" />
                    <div><h3>Choose your room.</h3><p>Single, double or triple sharing. Air-conditioned rooms, pool and spa, 800 metres from Amed Beach.</p></div>
                  </div>
                </article>
              </Reveal>
              <Reveal className="experience-food">
                <article className="experience-card food-card">
                  <div className="experience-body experience-feature">
                    <span className="experience-icon"><Salad size={38} aria-hidden="true" /></span>
                    <span className="experience-divider" aria-hidden="true" />
                    <div><h3>Food that supports your training.</h3><p>Three fresh vegetarian meals on study days. Vegan, gluten-free and lactose-free options are available.</p></div>
                  </div>
                </article>
              </Reveal>
            </div>
            <p className="experience-footnote">On free days, walk to Amed Beach or explore its celebrated dive sites.</p>
          </div>
        </section>

        <section className="section fit-section stories" id="stories" aria-labelledby="stories-title">
          <div className="container">
            <div className="stories-layout">
              <Reveal className="stories-image"><ResponsiveImage name="storiesPortrait" alt="A graduating community of Trimurti Yoga teachers in Bali" fill sizes="(max-width: 900px) 100vw, 100svh" /></Reveal>
              <Reveal className="stories-copy">
                <h2 id="stories-title">Student stories from Trimurti.</h2>
                <p>Watch video interviews with graduates from Norway, Germany, Poland and other countries.</p>
                <Link className="button button-light" href="https://trimurtiyogabali.com/testimonials/" target="_blank" rel="noreferrer">
                  Explore stories in new tab <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section fit-section journal" id="journal" aria-labelledby="journal-title">
          <div className="container">
            <Reveal className="section-intro journal-intro">
              <div className="journal-title-group"><h2 id="journal-title">Notes for your yoga journey.</h2></div>
              <Link className="text-link" href="https://trimurtiyogabali.com/blog-yoga/" target="_blank" rel="noreferrer">Visit journal in new tab <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </Reveal>
            <div className="journal-layout">
              <Reveal className="journal-feature">
                <article className="journal-card">
                  <Link className="journal-image" href={journalPosts[0].href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                    <ResponsiveImage name={journalPosts[0].image} alt="" fill sizes="(max-width: 900px) 100vw, 100svh" />
                  </Link>
                  <div className="journal-body">
                    <h3><Link href={journalPosts[0].href} target="_blank" rel="noreferrer" aria-label={`${journalPosts[0].title} (opens in a new tab)`}>{journalPosts[0].title}</Link></h3>
                    <Link className="journal-link" href={journalPosts[0].href} target="_blank" rel="noreferrer">Read in new tab <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </div>
                </article>
              </Reveal>
              <div className="journal-secondary">
                {journalPosts.slice(1).map((post) => (
                  <Reveal key={post.href}>
                    <article className="journal-card journal-row">
                      <Link className="journal-image" href={post.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                        <ResponsiveImage name={post.image} alt="" fill sizes="(max-width: 600px) 120px, (max-width: 900px) 250px, 190px" />
                      </Link>
                      <div className="journal-body">
                        <h3><Link href={post.href} target="_blank" rel="noreferrer" aria-label={`${post.title} (opens in a new tab)`}>{post.title}</Link></h3>
                        <Link className="journal-link" href={post.href} target="_blank" rel="noreferrer">Read in new tab <ArrowUpRight size={16} aria-hidden="true" /></Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section fit-section faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <Reveal className="faq-panel">
              <div className="faq-visual"><ResponsiveImage name="communityPortrait" alt="Students taking part in a Balinese blessing" fill sizes="(max-width: 900px) 100vw, 100svh" /></div>
              <h2 id="faq-title">Questions before Bali.</h2>
              <p>Everything you need to feel prepared for training at Kelapa Cottage.</p>
              <Link className="button button-light" href="mailto:ajay.sharma.trimurtiyoga@gmail.com">Ask a question <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </Reveal>
            <FaqList />
          </div>
        </section>

        <section className="section apply" id="apply" aria-labelledby="apply-title">
          <div className="container apply-grid">
            <Reveal className="apply-copy">
              <ResponsiveImage name="journalPortrait" alt="" fill sizes="(max-width: 900px) 100vw, 100svh" className="apply-photo" />
              <h2 id="apply-title">Start your application.</h2>
              <p>Choose your training and preferred dates. The team will help with pricing, rooms and next steps.</p>
              <div className="apply-contact">
                <div><MapPin size={20} aria-hidden="true" /><span>Kelapa Cottage, Amed<br />Karangasem, Bali 80852</span></div>
                <Link href="mailto:ajay.sharma.trimurtiyoga@gmail.com"><MessageCircle size={20} aria-hidden="true" /><span>ajay.sharma.trimurtiyoga@gmail.com</span></Link>
                <Link href="https://wa.me/491719267148" target="_blank" rel="noreferrer" aria-label="+49 171 9267148, text only — contact Trimurti on WhatsApp in a new tab"><MessageCircle size={20} aria-hidden="true" /><span>+49 171 9267148, text only</span></Link>
              </div>
            </Reveal>
            <Reveal className="apply-form-wrap"><ApplicationForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="site-footer">
        <div className="container footer-main">
          <Link className="brand" href="/#home" aria-label="Trimurti Yoga Bali, back to top">
            <ResponsiveImage name="logo" alt="" sizes="46px" />
            <span className="brand-type"><strong translate="no">Trimurti Yoga</strong></span>
          </Link>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/#trainings">Trainings</Link><Link href="/#experience">Bali experience</Link><Link href="/#stories">Student stories</Link><Link href="/#journal">Journal</Link><Link href="/privacy-policy">Privacy</Link>
          </nav>
          <div className="footer-address"><strong>Amed, Bali</strong><Link href="mailto:ajay.sharma.trimurtiyoga@gmail.com">Email the Bali team</Link></div>
          <div className="footer-address"><strong>Cancona, Goa</strong><Link href="mailto:uttam.trimurtiyoga@gmail.com">Email the Goa team</Link></div>
          <div className="social-links">
            <Link href="https://www.instagram.com/trimurtiyoga/" target="_blank" rel="noreferrer" aria-label="Instagram in a new tab">Instagram</Link>
            <Link href="https://www.youtube.com/c/Trimurtiyoga" target="_blank" rel="noreferrer" aria-label="YouTube in a new tab">YouTube</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Trimurti Yoga Bali</span>
          <Link href="/#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </footer>
    </ApplicationProvider>
  );
}
