import type { Metadata } from "next";
import { profile } from "../content";
import { MotionBlock, PageIntroMotion } from "../motion";
import { PageShell } from "../shell";

export const metadata: Metadata = {
  title: "Contact — Hasini Pabba",
  description:
    "Connect with Hasini Pabba on GitHub, LinkedIn, or email.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntroMotion className="wrap page-intro" ariaLabelledBy="contact-heading">
        <span className="mono section-label">Connect</span>
        <h1 id="contact-heading" className="page-title">
          Get in touch.
        </h1>
        <p className="page-lead">
          {profile.role} · {profile.education.institution}
        </p>
      </PageIntroMotion>

      <section className="wrap contact-section" aria-label="Contact options">
        <div className="grid gap-5 md:grid-cols-2">
          {profile.email && (
            <MotionBlock className="contact-card" delay={0.04}>
              <span className="mono mini-index">EMAIL</span>
              <h2>Send a message</h2>
              <p className="contact-card-copy">
                Reach out directly for internships, project collaborations, or feedback.
              </p>
              <p className="mono contact-address">{profile.email}</p>
              <div className="project-links flex flex-wrap gap-3">
                <a className="press primary" href={"mailto:" + profile.email}>
                  Email Hasini
                </a>
              </div>
            </MotionBlock>
          )}

          <MotionBlock className="contact-card" delay={0.08}>
            <span className="mono mini-index">PROFILES</span>
            <h2>Elsewhere online</h2>
            <p className="contact-card-copy">
              Browse source repositories, hackathon builds, and background details.
            </p>
            <ul className="contact-list">
              <li>
                <a className="arrow-link" href={profile.github}>
                  <span>GitHub — github.com/hasinipabba</span>
                  <span className="link-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
              {profile.linkedin && (
                <li>
                  <a className="arrow-link" href={profile.linkedin}>
                    <span>LinkedIn — Hasini Pabba</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              )}
              {profile.resume && (
                <li>
                  <a className="arrow-link" href={profile.resume}>
                    <span>Résumé</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </MotionBlock>
        </div>
      </section>
    </PageShell>
  );
}
