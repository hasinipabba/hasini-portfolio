import type { Metadata } from "next";
import Image from "next/image";
import { moreProjects, projects } from "../content";
import { PageIntroMotion, ScrollRevealCard } from "../motion";
import { PageShell } from "../shell";
import {
  DetectiveStoryboard,
  InventraStoryboard,
  SignalStoryboard,
} from "../storyboards";

export const metadata: Metadata = {
  title: "Projects — Hasini Pabba",
  description:
    "Featured full-stack and AI/ML projects by Hasini Pabba: Lost & Found Detective, Last Signal, Inventra, and independent ML prototypes.",
};

function renderStoryboard(id: string) {
  if (id === "detective") return <DetectiveStoryboard />;
  if (id === "signal") return <SignalStoryboard />;
  if (id === "inventra") return <InventraStoryboard />;
  return null;
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageIntroMotion className="wrap page-intro" ariaLabelledBy="work-heading">
        <span className="mono section-label">Featured</span>
        <h1 id="work-heading" className="page-title">
          Selected work.
        </h1>
        <p className="page-lead">
          Full-stack and applied AI builds, with expandable case studies and live demos.
        </p>
      </PageIntroMotion>

      <section className="wrap work" aria-label="Featured projects">
        <div className="cards grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => {
            const hasCaseStudy = Boolean(
              project.problem ||
                project.premise ||
                project.workflowSummary ||
                project.workflowSteps?.length ||
                project.contribution ||
                project.screensDesigned ||
                project.technicalDetails ||
                project.architecture?.length
            );

            return (
              <ScrollRevealCard
                className="case"
                key={project.id}
                delay={index * 0.06}
              >
                <div id={project.id} className="card-anchor">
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
                </div>
                <div className="case-body">
                  <h2>{project.name}</h2>
                  <p>{project.summary}</p>
                  {project.stack.length > 0 && (
                    <ul aria-label="Technology stack" className="tags flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  )}
                  {hasCaseStudy && (
                    <details>
                      <summary className="case-summary">
                        <svg
                          className="case-chevron"
                          viewBox="0 0 16 16"
                          width="14"
                          height="14"
                          aria-hidden="true"
                        >
                          <path
                            d="M6 3.5L10.5 8L6 12.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>Read case study</span>
                      </summary>
                      <div className="case-study-body">
                        {renderStoryboard(project.id)}
                        <dl className="case-notes">
                          {project.problem && (
                            <>
                              <dt>The problem</dt>
                              <dd>{project.problem}</dd>
                            </>
                          )}
                          {project.premise && (
                            <>
                              <dt>Premise</dt>
                              <dd>{project.premise}</dd>
                            </>
                          )}
                          {(project.workflowSummary || project.workflowSteps?.length) && (
                            <>
                              <dt>{project.workflowTitle || "Workflow"}</dt>
                              <dd>
                                {project.workflowSummary && <p>{project.workflowSummary}</p>}
                                {project.workflowSteps && project.workflowSteps.length > 0 && (
                                  <ol className="case-steps">
                                    {project.workflowSteps.map((step, stepIndex) => (
                                      <li key={step.label || stepIndex}>
                                        {step.label && <strong>{step.label}: </strong>}
                                        {step.detail}
                                      </li>
                                    ))}
                                  </ol>
                                )}
                              </dd>
                            </>
                          )}
                          {project.contribution && (
                            <>
                              <dt>My contribution</dt>
                              <dd>{project.contribution}</dd>
                            </>
                          )}
                          {project.screensDesigned && (
                            <>
                              <dt>Screens I designed</dt>
                              <dd>{project.screensDesigned}</dd>
                            </>
                          )}
                          {project.technicalDetails && (
                            <>
                              <dt>Technical details</dt>
                              <dd>{project.technicalDetails}</dd>
                            </>
                          )}
                          {project.architecture && project.architecture.length > 0 && (
                            <>
                              <dt>Full architecture</dt>
                              <dd>
                                <ul className="case-arch">
                                  {project.architecture.map(({ label, detail }) => (
                                    <li key={label}>
                                      <strong>{label}:</strong> {detail}
                                    </li>
                                  ))}
                                </ul>
                              </dd>
                            </>
                          )}
                        </dl>
                      </div>
                    </details>
                  )}
                  {(project.live || project.code || project.setup) && (
                    <div className="project-links flex flex-wrap gap-4">
                      {project.live && (
                        <a className="arrow-link" href={project.live}>
                          <span>Live Demo</span>
                          <span className="link-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      )}
                      {project.code && (
                        <a className="arrow-link" href={project.code}>
                          <span>Source Code</span>
                          <span className="link-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      )}
                      {project.setup && (
                        <a className="arrow-link" href={project.setup}>
                          <span>Setup Guide</span>
                          <span className="link-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </ScrollRevealCard>
            );
          })}
        </div>
      </section>

      <section
        className="wrap more-work"
        id="more-projects"
        aria-labelledby="more-work-heading"
      >
        <div className="section-heading">
          <span className="mono section-label">Experiments</span>
          <h2 id="more-work-heading">More projects.</h2>
        </div>
        <div
          className={
            moreProjects.length === 2
              ? "more-cards grid gap-5 md:grid-cols-2"
              : "more-cards grid gap-5 md:grid-cols-3"
          }
        >
          {moreProjects.map((project, index) => (
            <ScrollRevealCard
              className="mini-case"
              key={project.id}
              delay={index * 0.06}
            >
              <span className="mono mini-index">
                {String(index + 4).padStart(2, "0")}
              </span>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              {project.screenshot && (
                <Image
                  className="project-shot"
                  src={project.screenshot}
                  width={1200}
                  height={675}
                  alt={project.screenshotAlt || project.name + " screenshot"}
                  loading="eager"
                  unoptimized
                />
              )}
              {(project.result || project.metrics) && (
                <dl className="case-notes">
                  {project.result && (
                    <>
                      <dt>Result</dt>
                      <dd>{project.result}</dd>
                    </>
                  )}
                  {project.metrics && (
                    <>
                      <dt>Metrics</dt>
                      <dd>{project.metrics}</dd>
                    </>
                  )}
                </dl>
              )}
              {(project.live || project.code) && (
                <div className="project-links flex flex-wrap gap-4">
                  {project.live && (
                    <a className="arrow-link" href={project.live}>
                      <span>Live Demo</span>
                      <span className="link-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  )}
                  {project.code && (
                    <a className="arrow-link" href={project.code}>
                      <span>Source Code</span>
                      <span className="link-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  )}
                </div>
              )}
            </ScrollRevealCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
