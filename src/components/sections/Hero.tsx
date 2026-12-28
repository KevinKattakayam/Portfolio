import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SectionLink } from "@/components/layout/SectionLink";
import { resumeFile, site } from "@/data/site";
import { asset } from "@/lib/utils";

export function Hero() {
  const [firstName, ...surname] = site.name.split(" ");
  return (
    <section id="top" aria-labelledby="hero-title" className="editorial-hero container-grid">
      <div className="hero-copy">
        <p className="editorial-label">Software Engineer <span>·</span> Class of {site.graduationYear}</p>
        <h1 id="hero-title">{firstName}<br />{surname.join(" ")}</h1>
        <p className="hero-focus">Backend, Full-Stack &amp; Applied AI</p>
        <p className="hero-intro">{site.intro}</p>
        <div className="hero-actions">
          <SectionLink id="work" className="editorial-button">
            Selected work <ArrowDown size={17} aria-hidden />
          </SectionLink>
          <a href={asset(resumeFile)} className="editorial-link">
            Résumé <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <ul className="hero-socials" aria-label="Professional links">
          {site.socials.slice(0, 2).map(({ label, href }) => (
            <li key={label}><a href={href} className="link-underline">{label}</a></li>
          ))}
          <li><a href={`mailto:${site.email}`} className="link-underline">Email</a></li>
        </ul>
      </div>
      <figure className="hero-portrait">
        <div>
          <Image src={asset(site.photo)} alt="Kevin Kattakayam" fill priority sizes="(min-width: 1024px) 300px, (min-width: 768px) 230px, 70vw" />
        </div>
        <figcaption>{site.location}</figcaption>
      </figure>
    </section>
  );
}
