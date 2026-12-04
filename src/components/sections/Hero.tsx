import Link from "next/link";
import { Award } from "lucide-react";
import { HeroArtwork } from "@/components/fx/HeroArtwork";
import { SectionLink } from "@/components/layout/SectionLink";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";
import { AvailabilityBadge } from "./AvailabilityBadge";

export function Hero() {
  const [first, ...last] = site.name.split(" ");

  return (
    <section id="top" aria-labelledby="hero-title" className="professional-hero">
      <div className="container-grid">
        <div className="professional-hero-grid">
          <div className="identity-copy">
            <p className="border-line bg-surface/80 text-step--1 mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-semibold shadow-sm">
              <Award className="text-accent size-4" aria-hidden="true" />
              Amazon ML Summer School
              <span className="text-muted font-normal">Completed 2026</span>
            </p>
            <p className="professional-role">
              B.Tech CSE (AI & ML) student <span aria-hidden="true" /> Expected graduation {site.graduationYear}
            </p>
            <h1 id="hero-title" className="professional-name">
              {first}
              <br />
              {last.join(" ")}
            </h1>
            <p className="professional-specialty">{site.focus}</p>
            <p className="professional-intro">{site.intro}</p>
            <AvailabilityBadge className="mt-4" />
            <div className="professional-actions">
              <SectionLink id="work" className={buttonVariants({ variant: "primary" })}>
                Explore my work
              </SectionLink>
              <Link href="/recruiter/" className={buttonVariants({ variant: "outline" })}>
                Recruiter view
              </Link>
            </div>
            <ul className="professional-socials" aria-label="Professional links">
              {site.socials.slice(0, 2).map((social) => (
                <li key={social.href}>
                  <a href={social.href} className="link-underline">
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <SectionLink id="contact" className="link-underline">
                  Contact
                </SectionLink>
              </li>
            </ul>
          </div>
          <HeroArtwork />
        </div>
      </div>
    </section>
  );
}
