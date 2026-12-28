"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { SectionLink } from "./SectionLink";

const primarySections = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="editorial-nav">
        <nav className="container-grid" aria-label="Main">
          <Logo />
          <div className="nav-sections">
            {primarySections.map(({ id, label }) => (
              <SectionLink key={id} id={id}>{label}</SectionLink>
            ))}
            <Link href="/work/">Project explorer</Link>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <Link className="nav-resume" href="/recruiter/">Résumé</Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-menu" : undefined}
              className="nav-menu"
            >
              <Menu size={21} aria-hidden />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
