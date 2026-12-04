import { about } from "@/data/about";
import { Portrait } from "./Portrait";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-surface">
      <div className="container-grid grid-12 items-center gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <Portrait />
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-6">
          <h2 id="about-title" className="display text-step-5">
            About
          </h2>
          <div className="mt-8 space-y-5">
            {about.story.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "heading text-step-2" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
