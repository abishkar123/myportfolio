import type { CSSProperties } from "react";
import Image from "next/image";
import RouteMap from "./RouteMap";
import {
  dsaRepo,
  education,
  experience,
  mortgageIQ,
  projects,
  site,
  skills,
} from "@/lib/data";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const heading = "text-4xl font-extrabold tracking-tight sm:text-5xl";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
      {children}
    </a>
  );
}

export function Hero() {
  return (
    <section className={`${wrap} pb-20 pt-10`}>
      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="max-w-[18ch] text-[2.6rem] font-black leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Abishkar Rai builds AI agents that know when to ask a human.
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg text-ink-muted sm:text-xl">
            I&apos;m a software engineer at Mortgage House in Sydney. This is a map of MortgageIQ, a
            multi-agent system I built to answer home loan questions.
          </p>
        </div>
        <Image
          src="/assets/portrait.png"
          alt="Abishkar Rai, smiling, in a black shirt"
          width={594}
          height={594}
          priority
          className="h-32 w-32 shrink-0 rounded-full sm:h-44 sm:w-44 lg:h-56 lg:w-56"
        />
      </div>
      <div className="mt-10">
        <RouteMap />
      </div>
      <p className="mt-6 max-w-[80ch] text-ink-muted">
        This demo runs in your browser. The calculator and eligibility results use rules from the
        MortgageIQ code, and the other answers are pre-written. It isn&apos;t financial advice.
      </p>
      <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        <ExternalLink href={mortgageIQ.live}>Open the live app</ExternalLink>
        <ExternalLink href={mortgageIQ.code}>Read the code</ExternalLink>
      </p>
    </section>
  );
}

export function Decisions() {
  return (
    <section className="bg-paper py-20">
      <div className={wrap}>
        <h2 className={heading}>How MortgageIQ stays reliable</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {mortgageIQ.decisions.map((d) => (
            <div key={d.title}>
              <dt className="text-xl font-extrabold">{d.title}</dt>
              <dd className="mt-2 max-w-[56ch] text-lg text-ink-muted">{d.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-ink-muted">Built with {mortgageIQ.stack}.</p>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className={`${wrap} py-24`}>
      <h2 className={heading}>More projects</h2>
      <div className="mt-12 space-y-20">
        {projects.map((p) => (
          <article key={p.title}>
            <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[5fr_7fr]">
              <h3 className="text-3xl font-extrabold tracking-tight">{p.title}</h3>
              <p className="max-w-[62ch] text-lg">{p.description}</p>
            </div>
            <ol className="stops mt-8 font-bold" style={{ "--line": p.color } as CSSProperties}>
              {p.stops.map((stop) => (
                <li key={stop}>{stop}</li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-x-12 gap-y-4 lg:flex-row lg:justify-between">
              <p className="text-ink-muted">{p.stack}</p>
              <p className="flex flex-wrap gap-x-6 gap-y-3">
                {p.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-20 text-lg">
        I also keep my <ExternalLink href={dsaRepo}>algorithm solutions in JavaScript</ExternalLink>{" "}
        on GitHub.
      </p>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-paper py-24">
      <div className={wrap}>
        <h2 className={heading}>Experience</h2>
        <ol className="mt-12">
          {experience.map((job, i) => (
            <li
              key={job.company}
              className="relative pb-14 pl-12 last:pb-0 lg:grid lg:grid-cols-[4fr_7fr] lg:gap-12"
            >
              {i < experience.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-[10px] top-3 w-2 bg-line-orange"
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 h-7 w-7 rounded-full border-[5px] border-ink ${
                  i === 0 ? "bg-signal" : "bg-paper"
                }`}
              />
              <div>
                <h3 className="text-2xl font-extrabold">{job.company}</h3>
                <p className="mt-1 text-lg">{job.role}</p>
                <p className="text-ink-muted">{job.period}</p>
              </div>
              <ul className="mt-4 max-w-[68ch] space-y-3 text-lg text-ink-muted lg:mt-0">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={`${wrap} grid gap-16 py-24 lg:grid-cols-2`}>
      <div>
        <h2 className={heading}>About me</h2>
        <div className="mt-8 max-w-[60ch] space-y-5 text-lg">
          <p>
            I&apos;ve worked as a full-stack developer for more than three years, on real estate
            platforms, education software and AI tools. I&apos;m comfortable anywhere from a React
            interface to the APIs and cloud services behind it.
          </p>
          <p>
            Lately most of my work has been in AI: retrieval apps, customer service agents, and
            automation that saves teams time. I care about performance, clear architecture, and code
            reviews that help the whole team.
          </p>
        </div>
        <h3 className="mt-10 text-xl font-extrabold">Education and certifications</h3>
        <p className="mt-3 text-lg">
          {education.degree}
          <br />
          <span className="text-ink-muted">{education.school}</span>
        </p>
        <ul className="mt-4 space-y-1 text-lg text-ink-muted">
          {education.certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className={heading}>Skills</h2>
        <dl className="mt-8 border-t-2 border-ink">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr]">
              <dt className="font-extrabold">{s.group}</dt>
              <dd className="text-ink-muted">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="bg-signal py-20">
      <div className={wrap}>
        <h2 className={heading}>Talk to me</h2>
        <p className="mt-5 max-w-[56ch] text-lg">
          I&apos;m open to new roles, collaborations and interesting projects. Email is the quickest
          way to reach me.
        </p>
        <p className="mt-8">
          <a
            href={`mailto:${site.email}`}
            className="text-link break-all text-2xl sm:text-4xl lg:text-5xl"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg">
          <a href={site.phoneHref} className="text-link">
            {site.phone}
          </a>
          <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={site.github}>GitHub</ExternalLink>
          <ExternalLink href={site.resume}>Resume (PDF)</ExternalLink>
        </p>
      </div>
    </footer>
  );
}
