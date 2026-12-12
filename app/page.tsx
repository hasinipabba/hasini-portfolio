import Image from "next/image";
import Link from "next/link";
import { moreProjects, profile, projects } from "./content";
import { HeroStage, OpeningCurtain, ScrollRevealCard } from "./motion";
import { PageShell } from "./shell";

export default function HomePage() {
  return (
    <>
      <OpeningCurtain name={profile.name} />
      <PageShell>
        <HeroStage
          role={profile.role}
          name={profile.name}
          tagline={profile.tagline}
        />

        <section className="wrap home-preview" aria-labelledby="home-highlights">
          <div className="section-heading flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mono section-label">Highlights</span>
              <h2 id="home-highlights">Featured projects.</h2>
            </div>
            <Link className="arrow-link mono" href="/projects">
              <span>All projects ({projects.length + moreProjects.length})</span>
              <span className="link-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="cards grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <ScrollRevealCard
                className="case"
                key={project.id}
                delay={index * 0.06}
              >
                {project.screenshot && (
                  <div className="card-shot-wrap">
                    <Image
                      className="card-shot"
                      src={project.screenshot}
                      width={project.screenshotWidth || 1200}
                      height={project.screenshotHeight || 540}
                      alt={project.screenshotAlt || project.name + " screenshot"}
                      loading="eager"
                      unoptimized
                    />
                  </div>
                )}
                <div className="case-body">
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="project-links flex flex-wrap gap-4">
                    <Link className="arrow-link" href={`/projects#${project.id}`}>
                      <span>Case study</span>
                      <span className="link-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                    {project.live && (
                      <a className="arrow-link" href={project.live}>
                        <span>Live Demo</span>
                        <span className="link-arrow" aria-hidden="true">
                          →
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </ScrollRevealCard>
            ))}
          </div>
        </section>

        <section className="wrap home-overview grid gap-5 md:grid-cols-2" aria-label="Quick links">
          <article className="mini-case">
            <span className="mono mini-index">EDUCATION & SKILLS</span>
            <h3>{profile.education.degree}</h3>
            <p>
              {profile.education.institution} · CGPA {profile.education.gpa}
            </p>
            <div className="project-links flex flex-wrap gap-4">
              <Link className="arrow-link" href="/about">
                <span>Read bio & skills</span>
                <span className="link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </article>

          <article className="mini-case">
            <span className="mono mini-index">CONTACT</span>
            <h3>Get in touch</h3>
            <p>Connect on GitHub, LinkedIn, or send an email to {profile.email}.</p>
            <div className="project-links flex flex-wrap gap-4">
              <Link className="arrow-link" href="/contact">
                <span>Contact options</span>
                <span className="link-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </article>
        </section>
      </PageShell>
    </>
  );
}
