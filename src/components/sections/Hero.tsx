import Link from "next/link";
import { ArrowDown, ArrowUpRight, Award } from "lucide-react";
import { HeroArtwork } from "@/components/fx/HeroArtwork";
import { SectionLink } from "@/components/layout/SectionLink";
import { buttonVariants } from "@/components/ui/button";
import { resumeFile, site } from "@/data/site";
import { asset } from "@/lib/utils";
import { AvailabilityBadge } from "./AvailabilityBadge";

export function Hero() {
  const [first, ...last] = site.name.split(" ");
  return (
    <section id="top" aria-labelledby="hero-title" className="professional-hero">
      <div className="container-grid professional-hero-grid">
        <div className="identity-copy">
          <SectionLink id="credentials" className="hero-achievement"><Award size={15} aria-hidden /> Amazon ML Summer School <span>2026</span></SectionLink>
          <p className="professional-role">Software Engineer <span aria-hidden /> Class of {site.graduationYear}</p>
          <h1 id="hero-title" className="professional-name">{first}<br />{last.join(" ")}</h1>
          <p className="professional-specialty">Backend, Full-Stack &amp; Applied AI</p>
          <p className="professional-intro">{site.intro}</p>
          <AvailabilityBadge className="mt-5" />
          <div className="professional-actions">
            <SectionLink id="work" className={buttonVariants({ variant: "primary" })}>
              Selected work <ArrowDown size={17} aria-hidden />
            </SectionLink>
            <a href={asset(resumeFile)} className={buttonVariants({ variant: "outline" })}>
              Résumé <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <ul className="professional-socials" aria-label="Professional links">
            {site.socials.slice(0, 2).map(({ label, href }) => (
              <li key={href}><a href={href} className="link-underline">{label}</a></li>
            ))}
            <li><Link href="/recruiter/" className="link-underline">Recruiter view</Link></li>
            <li><SectionLink id="contact" className="link-underline">Contact</SectionLink></li>
          </ul>
        </div>
        <HeroArtwork />
      </div>
    </section>
  );
}
