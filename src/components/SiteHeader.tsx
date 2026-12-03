"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";

const navItems = [
  { label: "Trainings", href: "/#trainings", id: "trainings" },
  { label: "Why Trimurti", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Stories", href: "/#stories", id: "stories" },
  { label: "Journal", href: "/#journal", id: "journal" },
  { label: "FAQ", href: "/#faq", id: "faq" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [headerHidden, setHeaderHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current = "";
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });
      const apply = document.getElementById("apply");
      if (apply && apply.offsetTop <= marker) current = "apply";
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setHeaderHidden(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={headerHidden ? "site-header header-hidden" : "site-header"} inert={headerHidden} aria-hidden={headerHidden || undefined}>
      <div className="container header-inner">
        <Link className="brand" href="/#home" aria-label="Trimurti Yoga Bali, home" onClick={() => setMenuOpen(false)}>
          <ResponsiveImage name="logo" alt="" loading="eager" sizes="50px" />
          <span className="brand-type"><strong translate="no">Trimurti Yoga</strong></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.id} className={activeSection === item.id ? "nav-link active" : "nav-link"} href={item.href} aria-current={activeSection === item.id ? "location" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className={activeSection === "apply" ? "button button-primary header-cta active" : "button button-primary header-cta"} aria-current={activeSection === "apply" ? "location" : undefined} href="/#apply">Apply now <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav container" aria-label="Mobile navigation">
          <div className="mobile-nav-grid">
            {navItems.map((item) => (
              <Link key={item.id} href={item.href} onClick={() => setMenuOpen(false)}>{item.label} <ArrowUpRight size={17} aria-hidden="true" /></Link>
            ))}
            <Link className="mobile-apply" href="/#apply" onClick={() => setMenuOpen(false)}>Apply now <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
