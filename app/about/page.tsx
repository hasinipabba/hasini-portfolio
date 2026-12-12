import type { Metadata } from "next";
import { profile } from "../content";
import { MotionBlock, PageIntroMotion } from "../motion";
import { PageShell } from "../shell";

export const metadata: Metadata = {
  title: "About — Hasini Pabba",
  description:
    "Background, B.Tech AI/ML education at NIAT Hyderabad, CGPA, and technical skills of Hasini Pabba.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageIntroMotion className="wrap page-intro" ariaLabelledBy="about-heading">
        <span className="mono section-label">Profile</span>
        <h1 id="about-heading" className="page-title">
          About me.
        </h1>
      </PageIntroMotion>

      <section className="wrap about grid gap-10 md:grid-cols-2" aria-label="Bio, education, and skills">
        <MotionBlock className="about-col" delay={0.04}>
          <p className="about-bio">{profile.bio}</p>
          <div className="edu-block">
            <h2>Education</h2>
            <p className="edu-degree">{profile.education.degree}</p>
            <p className="edu-school">{profile.education.institution}</p>
            <p className="edu-coursework">
              <strong>Relevant coursework:</strong> {profile.education.coursework}
            </p>
            {profile.education.gpa && (
              <p className="edu-coursework">
                <strong>CGPA:</strong> {profile.education.gpa}
              </p>
            )}
            {(profile.education.dates || profile.education.semester) && (
              <dl className="case-notes edu-meta">
                {profile.education.dates && (
                  <>
                    <dt>Dates</dt>
                    <dd>{profile.education.dates}</dd>
                  </>
                )}
                {profile.education.semester && (
                  <>
                    <dt>Semester</dt>
                    <dd>{profile.education.semester}</dd>
                  </>
                )}
              </dl>
            )}
          </div>
        </MotionBlock>

        <div className="skills-col" id="skills">
          <h2>Technical skills</h2>
          <div className="skill-groups">
            {profile.skillGroups.map((group, index) => (
              <MotionBlock
                className="skill-group"
                key={group.label}
                delay={0.05 + index * 0.04}
              >
                <h3 className="mono skill-label">{group.label}</h3>
                <ul className="tags flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </MotionBlock>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
